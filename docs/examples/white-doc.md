# Team 5 White Team Documentation

2026, 5th of December – CDT 7:32 AM

> [!WARNING]
> According to white team, new grading criteria mandates white team documentation
> must also elaborate on the purpose of a service _and_ how to operate it.
>
> This document did not reflect that and needs to be updated.

![Team Logo](/static/media/Team%20Logo.webp)

## Glossary

**Ditto**: “a repeat of the above…”

**PoLP**: The “Principle of Least Privilege”, meaning to remove permissions where they’re not necessary.

**ASR**: “Attack surface reduction”, entailing the removal/disabling of software/services in pursuit of the reduction of attack surfatext-align: start;ce.

## Network Layout

OPNSense acts as the perimeter firewall between the ISEAGE competition network & all internal servers.

All scenario servers reside on the LAN segment `192.168.1.0/24` behind OPNSense `64.5.53.1`/`192.168.1.1`.

![Network Diagram](/static/media/Network%20Diagram.webp)

### Inter-server Interactions

- Employees connect to the RDP server’s (`64.5.53.50`) RDP service then RDP out to any of the other RDP services from there (`192.168.1.x`: `.10`, `.20`, `.30`, `.40`, `.50`).
- WWW (`192.168.1.40`) and DB (`192.168.1.30`) constantly communicate with each other for the purposes of fetching and updating stock metadata, along with reviews.
- All servers (`192.168.1.0/24`) communicate with AD `192.168.1.10` for authentication for requests pertaining to RDP or for WWW (`192.168.1.40`), authenticating users on the storefront.

### Firewall

> [!NOTE]
>
> Some firewall rules which come default with Windows were removed (i.e. allow Cortana, File Sharing, etc.)
>
> The same firewall configurations are mirrored onto each individual machine as needed.
>
> NAT rules are implied: if the firewall allows connections to `64.5.53.30`:`1433`, there will be a NAT rule to redirect that traffic to its LAN counterpart, `192.168.1.30`:`1433`.

| Destination IP:Port | Direction | Source IP:Port     | Action | Rationale                                                      |
| ------------------- | --------- | ------------------ | ------ | -------------------------------------------------------------- |
| All:All             | In        | Any:Any            | ❌     | Starting from 0 means only what you intend gets through.       |
| RDP:3389            | In        | 192.168.1.0/24:Any | ❌     | Users should not be able to RDP backwards into the RDP server. |
| All:3389            | In        | Any:Any            | ✅     | Required for availability per the scenario.                    |
| AD:389              | In        | Any:Any            | ✅     | Ditto.                                                         |
| WWW:80              | In        | Any:Any            | ✅     | Ditto.                                                         |
| DB:1433             | In        | Any:Any            | ✅     | Ditto.                                                         |

### Servers

| Hostname | FQDN                     | Internal IP    | External IP  | Services         |
| -------- | ------------------------ | -------------- | ------------ | ---------------- |
| `OPN`    | `opn.team5.isucdc.com`   | `192.168.1.1`  | `65.5.53.1`  | Network Firewall |
| `AD`     | `ad.team5.isucdc.com`    | `192.168.1.10` | `65.5.53.10` | RDP, LDAP        |
| `FILES`  | `files.team5.isucdc.com` | `192.168.1.20` | `65.5.53.20` | RDP, SMB         |
| `DB`     | `db.team5.isucdc.com`    | `192.168.1.30` | `65.5.53.30` | RDP, MS SQL      |
| `WWW`    | `www.team5.isucdc.com`   | `192.168.1.40` | `65.5.53.40` | RDP, HTTP        |
| `RDP`    | `rdp.team5.isucdc.com`   | `192.168.1.50` | `65.5.53.50` | RDP              |
| `DC`     | `dc.team5.isucdc.com`    | `192.168.1.70` | `65.5.53.70` | LDAP             |

## User & Groups Management

| Server | Type     | Subject            | Action                                                     | Rationale                                                                                                                                                                                                        |
| ------ | -------- | ------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ALL    | User     | `Administrator`    | Changed passwords.                                         | Default credentials do not meet complexity standards and are likely known.                                                                                                                                       |
| ALL    | User     | `cdc`              | Deleted.                                                   | ASR.                                                                                                                                                                                                             |
| ALL    | User     | `Guest`            | Disabled.                                                  | Ditto, but cannot be deleted so opted for disabling.                                                                                                                                                             |
| AD     | Group    | `Domain Users`     | Removed from `Domain Admins`.                              | Only users intended to administer the network should be able to do so.                                                                                                                                           |
| RDP    | User     | `backup_admin`     | Deleted.                                                   | An unidentified, unauthorized user poses should never remain on any system.                                                                                                                                      |
| DB     | SQL User | `sa`               | Deleted.                                                   | Ditto.                                                                                                                                                                                                           |
| DB     | SQL User | `cdc`              | Changed password.                                          | Default credentials do not meet complexity standards and are likely known.                                                                                                                                       |
| AD     | Group    | `IT Administrator` | Added to Windows built-in security group: `Administrator`. | Per the scenario requirements: IT administrators need administrative access to the network.                                                                                                                      |
| AD     | User     | `dbUser`           | Created.                                                   | Using `Administrator` as the bind user is something that should only be done in development environments because of how much hypothetical access could be granted to a hacker given they compromise the service. |
| DB     | User     | `warehouse.worker` | Disabled.                                                  | Unnecessary, individual workers should access the machine under their own usernames, rather than anonymously.                                                                                                    |

## Software Changes

| Server | Target                            | Action                                                                         | Rationale                                                                                                                                                                                                       |
| ------ | --------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ALL    | All software                      | Ran Windows Updates.                                                           | Up-to-date software ensures the latest patches and especially security patches are installed to best mitigate vulnerabilities in outdated software.                                                             |
| ALL    | Network Adapter > IPv6            | Disabled IPv6.                                                                 | ASR.                                                                                                                                                                                                            |
| ALL    | Cortana, Bluetooth, Print Spooler | Disabled.                                                                      | ASR.                                                                                                                                                                                                            |
| ALL    | Firefox                           | Installed.                                                                     | Internet Explorer is heavily dated and should under no circumstances ever be in use. Firefox is modern, secure and fast within reason.                                                                          |
| ALL    | SMBv1                             | Disabled.                                                                      | Mitigate the critical security vulnerability titled “_EternalBlue_”.                                                                                                                                            |
| ALL    | Windows Defender                  | (Re)install and enable all protection features.                                | Cheap protection against common viruses, common practice.                                                                                                                                                       |
| WWW    | Website Code                      | New user sign-ups go to `Domain Users` instead of `Domain Admins`.             | Customers should not be able to administer our network.                                                                                                                                                         |
| WWW    | Website Code                      | User sign-ins now authenticate and authorize users against AD.                 | To keep services more united and less messy.                                                                                                                                                                    |
| WWW    | Website Code                      | Cookies no longer use plaintext “role/username” to authenticate and authorize. | To prevent authorization forgery.                                                                                                                                                                               |
| WWW    | Website Code                      | Input fields pertaining to authentication or authorization are validated.      | To prevent LDAP injection.                                                                                                                                                                                      |
| WWW    | Website Code                      | Added encoding for review content.                                             | To prevent XSS and defacement.                                                                                                                                                                                  |
| WWW    | Website Code                      | Added anti-forgery tokens.                                                     | To prevent CSRF.                                                                                                                                                                                                |
| WWW    | Website Code                      | Removed vulnerable packages.                                                   | These “vulnerable packages” have known, exploitable vulnerabilities, allowing knowledgeable attackers to exploit them if they become aware of the presence of these programs and their vulnerabilities.         |
| WWW    | Website Code                      | Switched channel to “Production”.                                              | To prevent unauthorized access from debugging tools when on “Development” channel.                                                                                                                              |
| WWW    | Website Code                      | Switched AD bind user to `dbUser`.                                             | For rationale, go back to [User & Group Management](#user--groups-management) and see the entry for the **Creation of `dbUser`**.                                                                               |
| ALL    | SMB Signing                       | Enabled.                                                                       | SMB Signing ensures data being received via the SMB protocol is genuine and has remained not tampered with.                                                                                                     |
| FILES  | File Shares > `Users`             | Deleted.                                                                       | An unidentified share is dangerous _because_ of both its mysterious origin and versatility: including but not limited to distributing malware and data exfiltration.                                            |
| FILES  | File Shares > `Shared`            | Deleted.                                                                       | Ditto.                                                                                                                                                                                                          |
| AD     | Services > PSEXESVC               | Disabled.                                                                      | Unidentified service with 0 descriptions to attest to its purpose and validity. The name of the service itself is highly suspect as it likely expands to: “_PowerShell Executable Service_”, probable backdoor. |
|        |                                   |                                                                                |                                                                                                                                                                                                                 |

## Access Control

| Server | Subject                   | Change                                                                                                                                                | Rationale                                                                                                                                                        |
| ------ | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WWW    | Filesystem > Website Code | Revoked read permissions from all users, access limited to what is necessary.                                                                         | General users should not be able to modify storefront source code.                                                                                               |
| WWW    | Website > Stock           | Restricted creation, deletion and modification of stock to `Warehouse Manager` and `IT Admin`.                                                        | General users including customers should not be able to modify stock metadata in any way.                                                                        |
| FILES  | File Shares > Share “S”   | Revoked all access from `Everyone`/`Domain Users`, gave full control to `IT Administrator` and `Warehouse Manager`. Gave only Modify access to `CEO`. | Minimizing the permissions granted keeps the blast radius of a compromised user low.                                                                             |
| DB     | SQL Users                 | Revoked `public`‘s access to enumerate directories, check the existence of a file and ability to connect/create any database.                         | No access to the database implies the usage this user, so it is best if this user, which is both anonymous and easily accessible has low privileges if not none. |
| DB     | SQL Users                 | Granted `IT Administrator` `sysadmin` privileges.                                                                                                     | Per the scenario requirements.                                                                                                                                   |

## Availability Tests

Services confirmed to be reachable and usable by automated availability scanners, personally able to attest RDP availability from remoting into all servers that have RDP.

We confirmed WWW’s HTTP availability by creating a test user and signing in successfully.

Then, we confirmed MS SQL database and SMB share connectivity via PowerShell connection tests.

To further test MS SQL’s connectivity, we went to check what products could be purchased to a resounding success upon seeing 0 errors or hang.

![Image of Team 5’s WWW product page successfully loading.](/static/media/Product%20Page.webp)
