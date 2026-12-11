-- 1. Which client has the highest monthly IT cost?

SELECT
    c.client_name,
    SUM(a.monthly_cost) AS total_monthly_cost
FROM clients c
JOIN assets a
    ON c.client_id = a.client_id
GROUP BY c.client_name
ORDER BY total_monthly_cost DESC;


-- 2. Which assets have critical security vulnerabilities?

SELECT
    asset_id,
    client_id,
    device,
    os_version,
    security_status
FROM assets
WHERE security_status = 'Critical Vulnerability';


-- 3. Which assets have not been audited in over 90 days?

SELECT
    a.asset_id,
    c.client_name,
    au.audit_date
FROM assets a
JOIN clients c
    ON a.client_id = c.client_id
JOIN audits au
    ON a.asset_id = au.asset_id
WHERE au.audit_date < SYSDATE - 90
ORDER BY au.audit_date;


-- 4. Which assets are older than 4 years?

SELECT
    a.asset_id,
    c.client_name,
    a.device,
    a.purchase_date
FROM assets a
JOIN clients c
    ON a.client_id = c.client_id
WHERE a.purchase_date < ADD_MONTHS(SYSDATE, -48)
ORDER BY a.purchase_date;


-- 5. Client summary:
-- total assets, total monthly cost, and critical assets

SELECT
    c.client_name,
    COUNT(a.asset_id) AS total_assets,
    SUM(a.monthly_cost) AS total_monthly_cost,
    SUM(
        CASE
            WHEN a.security_status = 'Critical Vulnerability' THEN 1
            ELSE 0
        END
    ) AS critical_assets
FROM clients c
JOIN assets a
    ON c.client_id = a.client_id
GROUP BY c.client_name
ORDER BY total_monthly_cost DESC;


-- 6. Which old assets also have security issues?

SELECT
    a.asset_id,
    c.client_name,
    a.device,
    a.purchase_date,
    a.security_status
FROM assets a
JOIN clients c
    ON a.client_id = c.client_id
WHERE a.purchase_date < ADD_MONTHS(SYSDATE, -48)
  AND a.security_status IN (
      'Critical Vulnerability',
      'Update Pending'
  )
ORDER BY a.purchase_date;