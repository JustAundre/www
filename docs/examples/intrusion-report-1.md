# Intrusion Report

Team 5 — Johnlee's Strongest Soliders

2026 December 5th, 10 AM.

![Team Logo](/static/media/Team%20Logo.webp)

## Firewall Logs

### DNS Calls from Suspicious Server

- Target user(s):

  - N/A

- Target Server(s):

  - [*] AD
  - [ ] FILES
  - [ ] DB
  - [ ] WWW
  - [ ] RDP

- Volume of attack(s):
  - [*] Minimal
  - [ ] Moderate
  - [ ] Concerning
  - [ ] Intense

![image-20261205093424564](/static/media/image-20261205093424564.webp)

DNS isn’t a service that should generally be accessible to the public—however, the more interesting part is that these requests allegedly come from an IP on our address range. Even more concerning is how we have no access, visibility or knowledge of this server or its purpose. Previously, before the attack phase, we found out this same address was enrolled as a domain controller; and was removed because it was not a documented server nor could we validate it ourselves. This is likely a Red Team backdoor.

### SMB Connections

- Target user(s):

  - N/A

- Target Server(s):

  - [*] AD
  - [ ] FILES
  - [ ] DB
  - [*] WWW
  - [*] RDP

- Volume of attack(s):

  - [ ] Minimal
  - [*] Moderate
  - [ ] Concerning
  - [ ] Intense

  ![image-20261205085043844](/static/media/image-20261205085043844.webp)

  These attempts to access non-existent SMB shares are likely Red Team attempting to access the now-removed SMB back-doors planted across the servers. Luckily, they were both removed and blocked by the network firewall.

### Failed MS RPC Connections

- Target user(s):

  - N/A

- Target Server(s):

  - [ ] AD
  - [*] FILES
  - [ ] DB
  - [ ] WWW
  - [ ] RDP

- Volume of attack(s):

  - [ ] Minimal
  - [*] Moderate
  - [ ] Intense
  - [ ] Concerning

![image-20261205090206911](./assets/image-20261205090206911.png)

Microsoft Remote Procedure Call essentially is a way to remotely control and execute actions on a server—this service was previously determined by our team to not be necessary and was not included in the white-list in the Network Firewall. These calls are likely Red Team’s attempts to search, spray and exploit any known, possibly present exploitable unauthorized/insecure services.

### Searching For LDAP

- Target user(s):

  - N/A

- Target Server(s):

  - [ ] AD
  - [*] FILES
  - [ ] DB
  - [*] WWW
  - [*] RDP

- Volume of attack(s):

  - [ ] Minimal
  - [*] Moderate
  - [ ] Concerning
  - [ ] Intense

![image-20261205090654835](./assets/image-20261205090654835.png)

Port 389 is LDAP, and no servers host an LDAP service aside from our 2 domain controllers. Suspected to be Red Team again, as there would be no reason to attempt to a service which, evidently, does not exist.

## Failed Authentication Attempts

- Target user(s):

  - `FAKE\user`

- Target Server(s):

  - [ ] AD
  - [ ] FILES
  - [ ] DB
  - [ ] WWW
  - [*] RDP

- Volume of attack(s):

  - [*] Minimal
  - [ ] Moderate
  - [ ] Concerning
  - [ ] Intense

![Image](/static/media/image.webp)

The queried user does not exist and neither does the domain; our hypothesis is that Red Team is just “testing the waters” to see what works and to better gauge where we are and our security posture. We know the authentication attempt failed despite being labeled “Logon” because of the details tab which provided a status code for the event, and the code definition is an error.

## Overall

Red Team launched an assault, however rather than truly attempting to penetrate the network, they were likely **enumerating our network**, and **gauging our security** and seeing if we forgot any openings. That being said, we **do not believe they got inside** the network and so there is **no remedial action to take**.
