# AtlasEveryday passive security review

`zap-baseline.yaml` is a ZAP Automation Framework plan limited to public pages on `https://atlas-everyday.com/`. It checks the homepage and news page, crawls for up to two minutes using two threads with form processing/submission disabled, waits for passive scans, and creates JSON/HTML reports. No active scan, external host scan, authentication, or Worker API test is configured. This is a review, not a release gate or an assurance of security.

## Local scan (ZAP 2.17.1, Java 21)

Download and checksum-verify the official release using https://github.com/zaproxy/zaproxy/releases/tag/v2.17.1. Copy the plan to a private working directory, create `results/`, then run `zap.sh -cmd -dir /path/to/private-zap-home -autorun /path/to/private-work/plan.yaml` from that directory. Keep all reports, scan logs, and ZAP sessions outside the public repository. Review warnings and scope before interpreting the reports.

## Manual GitHub Actions review

The public repository must not disclose raw findings, including via Actions logs, artifacts or issues. The workflow is manual-only and requires an owner-controlled X.509 recipient certificate. The private key must stay offline and is never configured in GitHub. Create or obtain an RSA recipient certificate suitable for CMS encryption and store its base64-encoded PEM in the repository Actions secret `ZAP_REPORT_CERT_B64`. Without a valid certificate, the workflow stops before scanning. After running `ZAP passive security review`, download only the encrypted artifact, extract the CMS file from the artifact ZIP, and decrypt locally with the matching certificate and private key:

```sh
openssl cms -decrypt -binary -inform DER -in atlas-zap-report.cms \
  -recip recipient.pem -inkey recipient.key -out report.tar.gz
mkdir private-report && tar -xzf report.tar.gz -C private-report
```

Keep the decompressed report private. Failed scans may yield encrypted diagnostics rather than findings. The workflow does not modify production or block releases, and it never opens issues automatically. Do not schedule recurring scans until report handling and ownership are agreed, and assess any active/API scans separately on a test environment.
