# Intrusion Report

Team 5 — Johnlee's Strongest Soldiers

2026 December 5th, Noon.

![Team Logo](/static/media/Team%20Logo.webp)

## Firewall Logs

### Probes (Cont. From Previous Report)

Red Team continues their noise on our network, probing for services on our address range.

- Target user(s):

  - N/A

- Target Server(s):

  - [*] AD
  - [*] FILES
  - [*] DB
  - [*] WWW
  - [*] RDP

- Volume of attack(s):
  - [*] Minimal
  - [ ] Moderate
  - [ ] Concerning
  - [ ] Intense

![image-20261205093424564](/static/media/image-20261205093424564.webp)
![image-20261205085043844](/static/media/image-20261205085043844.webp)
![image-20261205090206911](/static/media/image-20261205090206911.webp)
![image-20261205090654835](/static/media/image-20261205090654835.webp)
![image-20261205111047983](/static/media/image-20261205111047983.webp)

Red Team likely has setup automation to spray our services with the intention of enumerating openings and generating noise in our logs.
This can easily be filtered out using some basic filters, however.

## Failed Authentication Attempts

- Target user(s):

  - `cdc`

- Target Server(s):

  - [ ] AD
  - [ ] FILES
  - [ ] DB
  - [ ] WWW
  - [*] RDP

- Volume of attack(s):

  - [*] Minimal
  - [ ] Moderate
  - [ ] Intense
  - [ ] Concerning

![Image](/static/media/cdc-login-1.webp)

This user which previously used to exist on the AD, was removed a week or two ago. Our hypothesis is that this was most likely Red Team because of how they used a piece of information that is:

- Exclusive to a subset of people
- Was accurate prior we (Blue Team) were enlisted to secure the network.

The user in question (`cdc`) was neither a standard Windows user, made by/for us nor a scenario user, and possessed administrative control of the domain.

## Normal Traffic & Activity

1. A majority of the traffic is not very noteworthy—it’s mostly employees signing in to do work as normal plus service uptime checks.
   ![Image](/static/media/admin-signin.webp)
   ![image-20261205112959311](/static/media/image-20261205112959311.webp)

1. A majority of the process creation logs over on DB are just from the continual execution of an authorized, recurring Python task.
   ![Image](/static/media/proc-create.webp)

1. While initially concerning to see something like a system/high-privileged local account signing on frequently (aka the below image), the below is just Windows running background tasks—you could see hundreds of these in a day and should warrant 0 concern.
   ![Image](/static/media/bg-procs.webp)

1. There’s also an abundance of these types of events being logged:
   ![image-20261205112713759](/static/media/image-20261205112713759.webp)
   These are just events from Windows’ window manager; also completely insignificant noise from the system.

1. `dbUser` just doing what it’s meant to do, nothing new. Even if it was compromised, it wouldn’t be able to do anything useful.
   ![image-20261205114940814](/static/media/dbUser-normal.webp)
   The image shows the dbUser just signing in, and it doing this frequently. This is expected behavior as the storefront queries the database when a user views products.

1. We noticed a large amount of these events on `FILES`:
   ![Image](/static/media/svchost-normal.webp)
   It became clear after looking into it that it was just more average system noise being generated—just the system elevating itself as needed for “common chores”, so to speak.

## Lack of Onboard Activity

The image below shows Windows Event Viewer logs for one of the servers—this server in particular lacks any activity, nevermind attacker activity. Large pools of inactivity span from a few minutes to a dozen or two.

![Image](/static/media/time-gaps-1.webp)

## Verification

1. We checked, the storefront remains _not_ defaced and the database’s data is within expected bounds (i.e. no negatives, values are valid integers, etc.)

1. The AD was confirmed to have only the users deemed necessary, with the exception of the newly-made customer accounts. No new privileged users have been created.

1. We confirmed firewall rules remained as they were before public deployment—the Network Firewall also remains up and filtering out traffic not explicitly allowed.

## Overall

Red Team is more or less, has a few fans pointed at our servers—they make other actions a bit harder to spot but no especially concerning actions were spotted. Action _was_ taken to verify the safety and uptime of our servers.
