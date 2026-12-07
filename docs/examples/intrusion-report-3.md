# Intrusion Report

Team 5 — Johnlee's Strongest Soldiers

2026 December 5th, afternoon.

![Team Logo](./assets/Team%20Logo.png)

## Firewall Logs

### Probes (Cont. From Previous Report)

Simply put, the port spraying from the past 2 reports is still occurring:

![image-20261205132549902](./assets/image-20261205132549902.png)
![image-20261205132605841](./assets/image-20261205132605841.png)
![image-20261205132629100](./assets/image-20261205132629100.png)
![image-20261205132951535](./assets/image-20261205132951535.png)

The above images show various ports on various IPs being sprayed. A majority of them are focused around well-known services but a good chunk are also firing at random high-range ports, with no globally assigned service. We speculate that Red Team is starting to ramp up the broadness of their scans, as none of their previous ones have worked—backed by our evident unimpaired uptime and service functionality.

## Normal Traffic & Activity

1. We noticed an influx of these packets which our Windows Firewall dropped:
   ![Image](./assets/net-discovery.webp)
   This traffic turned out to be LAN discovery; essentially a “Who’s There?” ping from another server. This is completely safe and insignificant.
2. More of the same from previous reports—non-interactive authentication (i.e. access to SMB shares, LDAP calls, etc.), with the addition of access being granted to the Bosses’ Logs SMB share file.
   ![Image](./assets/normal-logons.png)
   ![Image](./assets/cred-validation-1.webp)

## Activity Levels

After filtering out noise, our Microsoft Event Viewer logs haven’t had any significant, note-worthy activity with the sole exception of the volume of users logging in.

A majority of the traffic being logged in MS Event Viewer is, infact, just non-interactive sessions for services like SMB, LDAP authentication, etc. **Not** interactive sessions like Remote Desktop—this can  be seen in the below images:

![image-20261205131133840](./assets/image-20261205131133840.png)
![Image](./assets/Screenshot_2026-12-05_140918.png)

More on the login levels, it’s all authorized users and no unusual action was taken on these accounts based on the lack of any visible concerning changes in Windows Event Viewer.

![Image](./assets/admin-signin-2.webp)

## Verification

1. The storefront remains unaffected; there are no reviews which contain any attempts to inject unauthorized code as seen below:
   ![image-20261205131632768](./assets/image-20261205131632768.png)
   ![image-20261205135641180](./assets/image-20261205135641180.png)

1. The users on AD remain unexceptional—no new administrators or domain administrators, customers sit comfortably in the customers security group with no change, and we verified nothing new overall has been added to the AD.
   ![image-20261205131922210](./assets/image-20261205131922210.png)
   ![image-20261205131950993](./assets/image-20261205131950993.png)

1. We verified that customers remain in exclusively the `Customers` and `Domain Users` security groups:
   ![Image](./assets/customer-groups.webp)

## Overall

Our security posture is somewhat solidified, identifiable malicious traffic has been ramping down ever since Intrusion Report 1, and our systems remain unchanged. That being said, we’re suspecting there were things we missed—such as possible attempts of SQL, LDAP and various other types of injection due to the lack of detail in our logging systems.

To ensure continued security and uptime, we’ll continue to perceptively monitor Windows Event Viewer and OPNSense firewall logs and regularly check on service functionality. However, this time around the majority of things to comment on has been on the *absence* of any attacks.
