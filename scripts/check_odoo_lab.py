"""Run the existing Studio Lab checks through a read-only Odoo shell.

Usage: python scripts/check_odoo_lab.py
Optional arguments select an existing container and database. No service is
started, installed, upgraded, or reconfigured. Database credentials remain in
the container environment. The full process output is never printed.
"""

import argparse
import json
import subprocess
import sys


PAYLOAD = r'''
import contextlib
import io
import json
import odoo

result = {}
try:
    env.cr.execute("SET TRANSACTION READ ONLY")
    env.cr.execute("SHOW transaction_read_only")
    assert env.cr.fetchone()[0] == "on"
    env.cr.execute("SHOW server_version")
    result["postgresql_version"] = env.cr.fetchone()[0]
    result["odoo_version"] = odoo.release.version
    result["modules"] = env["ir.module.module"].search_read(
        [("name", "in", [
            "base", "web", "contacts", "lab_studio_mf02",
            "web_studio", "erp_studio_student"
        ])], ["name", "state", "installed_version"]
    )
    for module in result["modules"]:
        module.pop("id", None)
    result["sample_counts"] = {
        sample: env["res.partner"].search_count([("ref", "=", "STUDIO-" + sample)])
        for sample in ("M1", "M2")
    }
    result["project_models"] = sorted(
        name for name in env.registry.models
        if name.startswith(("erp.studio", "erp_studio"))
    )
    captured = io.StringIO()
    with contextlib.redirect_stdout(captured):
        with open("/mnt/extra-addons/lab_studio_mf02/checks/preview.py", encoding="utf-8") as source:
            exec(compile(source.read(), "<read-only-lab-check>", "exec"),
                 {"env": env, "__name__": "__main__"})
    lines = captured.getvalue().splitlines()
    combinations = [line for line in lines if line.startswith("OK |") and " | R" in line]
    denial = [line for line in lines if line.startswith("OK | Nhân viên |")]
    assert len(combinations) == 8, "Unexpected number of preview combinations"
    assert len(denial) == 1, "Access-denial check was not completed"
    result["preview_combinations_passed"] = len(combinations)
    result["access_denial_cases_passed"] = len(denial)
    result["read_only"] = True
finally:
    env.cr.rollback()

print("STUDIO_LAB_RESULT=" + json.dumps(result, ensure_ascii=False))
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--container", default="odoo-lab-web-1")
    parser.add_argument("--database", default="project_cnpm_group_i")
    args = parser.parse_args()
    command = [
        "docker", "exec", "-i", args.container, "sh", "-c",
        'export PGHOST="$HOST" PGPORT="$PORT" PGUSER="$USER" PGPASSWORD="$PASSWORD"; '
        'exec odoo shell -d "$1" --no-http --log-level=error',
        "studio-lab-read-only", args.database,
    ]
    try:
        run = subprocess.run(command, input=PAYLOAD, capture_output=True,
                             text=True, encoding="utf-8", timeout=120)
    except (OSError, subprocess.TimeoutExpired):
        print("Could not run the existing Odoo container. No service was changed.", file=sys.stderr)
        return 1
    results = [line.partition("=")[2] for line in run.stdout.splitlines()
               if line.startswith("STUDIO_LAB_RESULT=")]
    if run.returncode or len(results) != 1:
        print("Read-only Lab check failed. Check the local container and fixtures.", file=sys.stderr)
        return 1
    print(json.dumps(json.loads(results[0]), ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
