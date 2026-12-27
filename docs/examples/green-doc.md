# User Manual

> [!NOTE]
>
> This document refers to the [Super] key. On most keyboards it is labeled with the Windows logo, and many people call it the [Windows] key.
>
> Your password may not appear on screen as you type it. Nothing is shown, not even dots.
> This is normal, so type it carefully & press [ENTER].
>
> The tables below list each server's host-name & IP address.
> Whenever this document says "the server IP", use the address from the `IP` column.
>
> Every account belongs to the **TEAM5** domain.
> When you log in to a server (not the web store), enter your username as `TEAM5\username` (i.e. `TEAM5\jsmith`).

## Who Can Use What

Find your role in the left column. If you are unsure of your role, ask your IT Administrator.

| Role              | Web Store                                                                                 | Employee Remote Desktop (RDP server) | Company Share (`S:\`)               | Database (SSMS)      |
| ----------------- | ----------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------------- | -------------------- |
| Customer          | Shop, place orders, view your own orders                                                  | No                                   | No                                  | No                   |
| Warehouse Worker  | View the order queue, move orders forward, see exact stock counts                         | Yes                                  | No                                  | No                   |
| Warehouse Manager | Everything a Warehouse Worker can do, plus add products, change stock & cancel new orders | Yes                                  | Full access, including `BossesLogs` | Read & write records |
| CEO               | View every customer's orders                                                              | Yes                                  | Read & write                        | No                   |
| IT Administrator  | Everything                                                                                | Yes, plus every other server         | Full access                         | Full administrator   |

## Remote Login

### Server Info

| Hostname | FQDN                     | Internal IP    | External IP  | Services         | Intended Users                                                                      |
| -------- | ------------------------ | -------------- | ------------ | ---------------- | ----------------------------------------------------------------------------------- |
| `OPN`    | `opn.team5.isucdc.com`   | `192.168.1.1`  | `65.5.53.1`  | Network Firewall | Blue Team                                                                           |
| `AD`     | `ad.team5.isucdc.com`    | `192.168.1.10` | `65.5.53.10` | RDP, LDAP        | IT Administrators only                                                              |
| `FILES`  | `files.team5.isucdc.com` | `192.168.1.20` | `65.5.53.20` | RDP, SMB         | Reached automatically through the RDP server. IT Administrators may log in directly |
| `DB`     | `db.team5.isucdc.com`    | `192.168.1.30` | `65.5.53.30` | RDP, MS SQL      | Warehouse Managers (through SSMS), IT Administrators                                |
| `WWW`    | `www.team5.isucdc.com`   | `192.168.1.40` | `65.5.53.40` | RDP, HTTP        | Everyone, in a web browser                                                          |
| `RDP`    | `rdp.team5.isucdc.com`   | `192.168.1.50` | `65.5.53.50` | RDP              | CEO, Warehouse Workers, Warehouse Managers, IT Administrators                       |
| `DC`     | `dc.team5.isucdc.com`    | `192.168.1.70` | `65.5.53.70` | LDAP             | Blue Team                                                                           |

Employees should almost always log in to the **RDP server** (`64.5.53.50`). The other servers are for IT Administrators.

### Remote Desktop from Windows

1. Press the [Super] key, type `Remote Desktop Connection`, & click the first result.

1. In the **Computer** box, type the server IP (for most employees, `64.5.53.50`) & click **Connect**.

![Remote Desktop Connection window with the Computer box filled in](/static/media/Opening%20RDP.webp)

1. A window titled **Enter your credentials** appears.

   - If it already shows a name, click **More choices**, then **Use a different account**.
   - Type your username as `TEAM5\username`.
   - Type your password & click **OK**.

1. A warning may say _"The identity of the remote computer cannot be verified."_ Click **Yes** to continue.

1. The remote desktop opens. To leave, click the **X** on the blue bar at the top of the screen.

### Remote Desktop from Linux (Remmina)

1. If Remmina is not installed, install it by following the official instructions [here](https://remmina.org/how-to-install-remmina/#flatpak).

1. Press the [Super] key, type `Remmina`, & click it.

1. In the bar at the top of the window, make sure the drop-down on the left says **RDP**. Type the server IP (for most employees, `64.5.53.50`) & press [ENTER].

![Filling out credentials in Remmina](/static/media/image.webp)

1. When asked, fill in:

   - **Username:** your username, without `TEAM5\`
   - **Password:** your password
   - **Domain:** `TEAM5`

   Then click **OK**.

1. If asked to accept the server's certificate, click **Yes** (or **Accept**).

## Employee Tools (on the RDP server)

Log in to the RDP server (`64.5.53.50`) first, as described in **Remote Login**.

### Opening the Web Store

1. Open **Firefox** from the taskbar or the Start menu.
1. Go to `http://www.team5.isucdc.com` (or `http://64.5.53.40`).
1. Sign in with your username & password (see **Signing In**).

### The Company Share (`S:\`)

CEOs, Warehouse Managers & IT Administrators get the `S:\` drive automatically when they log in.

1. Open **File Explorer** (the folder icon on the taskbar, or press [Super] + [E]).
1. Click **This PC** on the left.
1. Double-click the drive named **S:**.

If you do not see the **S:** drive, log out & log back in. If it is still missing, contact your IT Administrator.

![Windows with File Explorer open, showing the S drive](/static/media/drive.webp)

### Boss's Log (Warehouse Managers)

Boss's Log is a web page that the system updates automatically. It lists products with reviews under 3 stars & products that are out of stock.

1. Open the **S:** drive (see above).
1. Open the **BossesLogs** folder. [VERIFY: confirm the exact folder name & file name of the log]
1. Double-click the log file to open it in your web browser.

![Windows with File Explorer open, showing the Bosses Log file](/static/media/image-3.webp)

### The Database in SSMS (Warehouse Managers & IT Administrators)

1. On the RDP server, press the [Super] key, type `SQL Server Management Studio`, & click it.
1. In the **Connect to Server** window, enter:
   - **Server type:** Database Engine
   - **Server name:** `db.team5.isucdc.com`
   - **Authentication:** Windows Authentication
1. Click **Connect**.
1. On the left, expand **Databases**, then **WebStore**, then **Tables**.
1. To view or edit records, right-click a table (for example `dbo.Products`) & choose **Select Top 1000 Rows** or **Edit Top 200 Rows**.

![SSMS Connect to Server window](/static/media/Connecting%20to%20SQL.webp)

## Web Store Guide

> [!IMPORTANT]
>
> You may be shown an "insecure" warning,
> Please find and click "Advanced" and click "Proceed" to go to our webstore.

The web store is at `http://www.team5.isucdc.com` (or `http://64.5.53.40`). It works in any web browser.
Customers can use it from their own computer.

The menu bar across the top of every page shows the following:

- Home
- Products
- Sign Up
- Sign In

After you sign in, "_Sign Up_" & "_Sign In_" are substituted by:

- Cart
- Orders
- Sign Out

![Image of not being signed into our Webstore](/static/media/image-1.webp)
![Image of header after signing in](/static/media/image-2.webp)

### Creating an Account (new customers)

1. Click **Sign Up** in the menu bar at the top.
1. Fill in every box:
   - **FirstName** & **LastName**
   - **Username:** up to 20 characters, using letters, numbers, `.`, `_` or `-`
   - **Password:** at least 8 characters
   - **Email**, **Address**, **City**, **State** & **PostalCode**
1. Click the **Sign Up** button at the bottom.
1. If you see _"Could not create the account"_, try a different username or a longer password.
   If it still fails, contact support.

### Creating an Account (New Customers)

1. Click **Sign Up** in the menu bar at the top.
1. Fill in every box:
   - **FirstName** & **LastName**
   - **Username:** up to 20 characters, using letters, numbers, `.`, `_` or `-`
   - **Password:** at least 8 characters
   - **Email**, **Address**, **City**, **State** & **PostalCode**
1. Click the **Sign Up** button at the bottom.
1. If you see _"Could not create the account"_, try a different username or a longer password.
   If it still fails, contact support.
