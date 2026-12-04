# Team 5 White Team Documentation

2026, 5th of December – CDT 7:32 AM

![Team Logo](./assets/Team%20Logo.png)

## Table of Contents

[TOC]

## Glossary

**Ditto**: “a repeat of the above…”

## Network Layout

OpnSense acts as the perimeter firewall between the ISEAGE competition network & all internal servers.

All scenario servers reside on the LAN segment `192.168.1.0/24` behind OpnSense `64.5.53.1`/`192.168.1.1`.

![Network Map](./assets/Network%20Diagram.png)

### Firewall

> [!NOTE]
>
> Specific firewall rules were removed which were not necessary (i.e. Cortana, File Sharing, etc.)

| Server              | Direction | Port/Service | IP:Port            | Action | Rationale                                                    |
| ------------------- | --------- | ------------ | ------------------ | ------ | ------------------------------------------------------------ |
| All                 | In        | ALL          | Any:Any            | ❌      | Starting from 0 means only what you intend gets through.     |
| All Windows servers | In        | RDP          | Any:Any            | ✅      | Required per the scenario.                                   |
| All Windows servers | In        | Netlogon     | Any:Any            | ✅      | Implicitly required per the scenario (for service functionality). |
| DB                  | In        | MSSQL        | Any:Any            | ✅      | Required per the scenario.                                   |
| AD                  | In        | LDAP         | Any:Any            | ✅      | Required per the scenario.                                   |
| WWW                 | In        | HTTP         | Any:Any            | ✅      | Required per the scenario.                                   |
| RDP                 | In        | RDP          | 192.168.1.0/24:Any | ❌      | Users should not be able to RDP backwards into the RDP server. |

### Servers

| Hostname | FQDN                     | Internal IP    | External IP  |
| -------- | ------------------------ | -------------- | ------------ |
| `OPN`    | `opn.team5.isucdc.com`   | `192.168.1.1`  | `65.5.53.1`  |
| `AD`     | `ad.team5.isucdc.com`    | `192.168.1.10` | `65.5.53.10` |
| `FILES`  | `files.team5.isucdc.com` | `192.168.1.20` | `65.5.53.20` |
| `DB`     | `db.team5.isucdc.com`    | `192.168.1.30` | `65.5.53.30` |
| `WWW`    | `www.team5.isucdc.com`   | `192.168.1.40` | `65.5.53.40` |
| `RDP`    | `rdp.team5.isucdc.com`   | `192.168.1.50` | `65.5.53.50` |
| `DC`     | `dc.team5.isucdc.com`    | `192.168.1.70` | `65.5.53.60` |

## User & Groups Management

| Server | Type | Subject | Action | Rationale |
|----|----|----|----|----|
| ALL | User | Administrator | Changed passwords | Default credentials do not meet complexity standards and are likely known. |
| ALL    | User  | cdc           | Deleted                        | Not a necessary user: follow the principle of “remove if not needed”. |
| ALL    | User  | Guest         | Disabled                       | Ditto, but cannot be deleted so opted for disabling.         |
| AD     | Group | Domain Users  | Removed from **Domain Admins** | Application of the Principle of Least Privilege              |
| RDP    | User  | backup_admin  | Deleted                        | Unidentified, likely unsafe to keep.                         |
| DB | SQL User | cdc | Changed password | Default credentials do not meet complexity standards and are likely known. |

## Software Changes

| Server | Target                            | Action                                                       | Rationale                                                    |
| ------ | --------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| ALL    | All software                      | Ran Windows Updates.                                         | Up-to-date software ensures the latest patches and especially security patches are installed to best mitigate vulnerabilities in outdated software. |
| ALL    | Network Adapter > IPv6            | Disabled IPv6.                                               | Not a necessary feature, commonly exploited: follow the principle of “remove if not needed”. |
| ALL    | Cortana, Bluetooth, Print Spooler | Disabled.                                                    | Ditto.                                                       |
| ALL    | Firefox                           | Install.                                                     | Internet Explorer is heavily dated and should under no circumstances ever be in use. Firefox is modern, secure and fast within reason. |
| ALL    | SMBv1                             | Disable.                                                     | Mitigate the critical security vulnerability titled “*EternalBlue*”. |
| ALL    | Windows Defender                  | (Re)install and enable all protection features.              | Cheap protection against common viruses, common practice.    |
| WWW    | Website Code                      | New user sign-ups go to `Domain Users` instead of `Domain Admins`. | Application of Principle of Least Privilege.                 |
| WWW    | Website Code                      | User sign-ins now authenticate and authorize users against AD. | To keep services more united and less messy.                 |
| WWW    | Website Code                      | Cookies no longer use plaintext “role/username” to authenticate and authorize. | To prevent authorization forgery.                            |
| WWW    | Website Code                      | Input fields pertaining to authentication or authorization are validated. | To prevent LDAP injection.                                   |
| WWW    | Website Code                      | Restricted creation, deletion and modification of stock to `Warehouse Manager` and `IT Admin`. | Application of Principle of Least Privilege.                 |
| WWW    | Website Code                      | Added encoding for review content.                           | To prevent XSS and defacement.                               |
| WWW    | Website Code                      | Added anti-forgery tokens.                                   | To prevent CSRF.                                             |
| WWW    | Website Code                      | Removed vulnerable packages.                                 | To reduce attack surface.                                    |
| WWW    | Website Code                      | Switched channel to “Production”.                            | To prevent unauthorized access from debugging tools when on “Development” channel. |
| ALL    | SMB Signing                       | Enabled.                                                     | SMB Signing ensures data being received via the SMB protocol is genuine and has remained not tampered with. |
|        |                                   |                                                              |                                                              |