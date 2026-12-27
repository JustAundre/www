# Intrusion Report

Team 5 — Johnlee's Strongest Soldiers

2026 December 5th, afternoon.

![Team Logo](/static/media/Team%20Logo.webp)

## Firewall Logs

### Probes (Cont. From Previous Report)

Simply put, the port spraying from the past 2 reports is still occurring:

![image-20261205132549902](/static/media/image-20261205132549902.webp)
![image-20261205132605841](/static/media/image-20261205132605841.webp)
![image-20261205132629100](/static/media/image-20261205132629100.webp)
![image-20261205132951535](/static/media/image-20261205132951535.webp)

The above images show various ports on various IPs being sprayed. A majority of them are focused around well-known services but a good chunk are also firing at random high-range ports, with no globally assigned service. We speculate that Red Team is starting to ramp up the broadness of their scans, as none of their previous ones have worked—backed by our evident unimpaired uptime and service functionality.

## Normal Traffic & Activity

1. We noticed an influx of these packets which our Windows Firewall dropped:
   ![Image](/static/media/net-discovery.webp)
   This traffic turned out to be LAN discovery; essentially a “Who’s There?” ping from another server. This is completely safe and insignificant.
2. More of the same from previous reports—non-interactive authentication (i.e. access to SMB shares, LDAP calls, etc.), with the addition of access being granted to the Bosses’ Logs SMB share file.
   ![Image](/static/media/normal-logons.webp)
   ![Image](/static/media/cred-validation-1.webp)

## Activity Levels

After filtering out noise, our Microsoft Event Viewer logs haven’t had any significant, note-worthy activity with the sole exception of the volume of users logging in.

A majority of the traffic being logged in MS Event Viewer is, infact, just non-interactive sessions for services like SMB, LDAP authentication, etc. **Not** interactive sessions like Remote Desktop—this can be seen in the below images:

![image-20261205131133840](/static/media/image-20261205131133840.webp)
![Image](/static/media/Screenshot_2026-12-05_140918.webp)

More on the login levels, it’s all authorized users and no unusual action was taken on these accounts based on the lack of any visible concerning changes in Windows Event Viewer.

![Image](/static/media/admin-signin-2.webp)

## Verification

1. The storefront remains unaffected; there are no reviews which contain any attempts to inject unauthorized code as seen below:
   ![image-20261205131632768](/static/media/image-20261205131632768.webp)
   ![image-20261205135641180](/static/media/image-20261205135641180.webp)

1. The users on AD remain unexceptional—no new administrators or domain administrators, customers sit comfortably in the customers security group with no change, and we verified nothing new overall has been added to the AD.
   ![image-20261205131922210](/static/media/image-20261205131922210.webp)
   ![image-20261205131950993](/static/media/image-20261205131950993.webp)

1. We verified that customers remain in exclusively the `Customers` and `Domain Users` security groups:
   ![Image](/static/media/customer-groups.webp)

## Overall

Our security posture is somewhat solidified, identifiable malicious traffic has been ramping down ever since Intrusion Report 1, and our systems remain unchanged. That being said, we’re suspecting there were things we missed—such as possible attempts of SQL, LDAP and various other types of injection due to the lack of detail in our logging systems.

To ensure continued security and uptime, we’ll continue to perceptively monitor Windows Event Viewer and OPNSense firewall logs and regularly check on service functionality. However, this time around the majority of things to comment on has been on the _absence_ of any attacks.
