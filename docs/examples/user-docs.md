# User Manual

> [!NOTE]
>
> This document refers to the [Super] key. On most keyboards it is labeled with the Windows logo, and many people call it the [Windows] key.
>
> Your password may not appear on screen as you type it. Nothing is shown, not even dots. This is normal, so type it carefully & press [ENTER].
>
> The tables below list each server's host-name & IP address. Whenever this document says "the server IP", use the address from the `IP` column.
>
> Every account belongs to the **TEAM5** domain. When you log in to a server (not the web store), enter your username as `TEAM5\username`, for example `TEAM5\jsmith`.

## Who Can Use What

Find your role in the left column. If you are unsure of your role, ask your IT Administrator.

| Role | Web Store | Employee Remote Desktop (RDP server) | Company Share (`S:\`) | Database (SSMS) |
| -- | -- | -- | -- | -- |
| Customer | Shop, place orders, view your own orders | No | No | No |
| Warehouse Worker | View the order queue, move orders forward, see exact stock counts | Yes | No | No |
| Warehouse Manager | Everything a Warehouse Worker can do, plus add products, change stock & cancel new orders | Yes | Full access, including `BossesLogs` | Read & write records |
| CEO | View every customer's orders | Yes | Read & write | No |
| IT Administrator | Everything | Yes, plus every other server | Full access | Full administrator |

## Remote Login

### Server Info

| Hostname | FQDN                     | Internal IP    | External IP  | Services         | Intended Users |
| -------- | ------------------------ | -------------- | ------------ | ---------------- | -- |
| `OPN`    | `opn.team5.isucdc.com`   | `192.168.1.1`  | `65.5.53.1`  | Network Firewall | Blue Team |
| `AD`     | `ad.team5.isucdc.com`    | `192.168.1.10` | `65.5.53.10` | RDP, LDAP        | IT Administrators only |
| `FILES`  | `files.team5.isucdc.com` | `192.168.1.20` | `65.5.53.20` | RDP, SMB         | Reached automatically through the RDP server. IT Administrators may log in directly |
| `DB`     | `db.team5.isucdc.com`    | `192.168.1.30` | `65.5.53.30` | RDP, MS SQL      | Warehouse Managers (through SSMS), IT Administrators |
| `WWW`    | `www.team5.isucdc.com`   | `192.168.1.40` | `65.5.53.40` | RDP, HTTP        | Everyone, in a web browser |
| `RDP`    | `rdp.team5.isucdc.com`   | `192.168.1.50` | `65.5.53.50` | RDP              | CEO, Warehouse Workers, Warehouse Managers, IT Administrators |
| `DC`     | `dc.team5.isucdc.com`    | `192.168.1.70` | `65.5.53.70` | LDAP             | Blue Team |

Employees should almost always log in to the **RDP server** (`64.5.53.50`). The other servers are for IT Administrators.

### Remote Desktop from Windows

1. Press the [Super] key, type `Remote Desktop Connection`, & click the first result.

2. In the **Computer** box, type the server IP (for most employees, `64.5.53.50`) & click **Connect**.

  ![Remote Desktop Connection window with the Computer box filled in](./assets/Opening%20RDP.png)

3. A window titled **Enter your credentials** appears.
  - If it already shows a name, click **More choices**, then **Use a different account**.
  - Type your username as `TEAM5\username`.
  - Type your password & click **OK**.

4. A warning may say *"The identity of the remote computer cannot be verified."* Click **Yes** to continue.

5. The remote desktop opens. To leave, click the **X** on the blue bar at the top of the screen.

### Remote Desktop from Linux (Remmina)

1. If Remmina is not installed, install it by following the official instructions [here](https://remmina.org/how-to-install-remmina/#flatpak).

2. Press the [Super] key, type `Remmina`, & click it.

3. In the bar at the top of the window, make sure the drop-down on the left says **RDP**. Type the server IP (for most employees, `64.5.53.50`) & press [ENTER].

![Filling out credentials in Remmina](./assets/image.png)

4. When asked, fill in:
  - **Username:** your username, without `TEAM5\`
  - **Password:** your password
  - **Domain:** `TEAM5`

  Then click **OK**.

5. If asked to accept the server's certificate, click **Yes** (or **Accept**).

## Employee Tools (on the RDP server)

Log in to the RDP server (`64.5.53.50`) first, as described in **Remote Login**.

### Opening the Web Store

1. Open **Firefox** from the taskbar or the Start menu.
2. Go to `http://www.team5.isucdc.com` (or `http://64.5.53.40`).
3. Sign in with your username & password (see **Signing In**).

### The Company Share (`S:\`)

CEOs, Warehouse Managers & IT Administrators get the `S:\` drive automatically when they log in.

1. Open **File Explorer** (the folder icon on the taskbar, or press [Super] + [E]).
2. Click **This PC** on the left.
3. Double-click the drive named **S:**.

If you do not see the **S:** drive, log out & log back in. If it is still missing, contact your IT Administrator.

![Windows with File Explorer open, showing the S drive](./assets/drive.png)

### Boss's Log (Warehouse Managers)

Boss's Log is a web page that the system updates automatically. It lists products with reviews under 3 stars & products that are out of stock.

1. Open the **S:** drive (see above).
2. Open the **BossesLogs** folder. [VERIFY: confirm the exact folder name & file name of the log]
3. Double-click the log file to open it in your web browser.

![Windows with File Explorer open, showing the Bosses Log file](./assets/image-3.png)

### The Database in SSMS (Warehouse Managers & IT Administrators)

1. On the RDP server, press the [Super] key, type `SQL Server Management Studio`, & click it.
2. In the **Connect to Server** window, enter:
  - **Server type:** Database Engine
  - **Server name:** `db.team5.isucdc.com`
  - **Authentication:** Windows Authentication
3. Click **Connect**.
4. On the left, expand **Databases**, then **WebStore**, then **Tables**.
5. To view or edit records, right-click a table (for example `dbo.Products`) & choose **Select Top 1000 Rows** or **Edit Top 200 Rows**.

![SSMS Connect to Server window](./assets/Connecting%20to%20SQL.png)

## Web Store Guide

> [!IMPORTANT]
>
> You may be shown an "insecure" warning; please click around for a tab labeled "Advanced" and click "Proceed" to go to our webstore.

The web store is at `http://www.team5.isucdc.com` (or `http://64.5.53.40`). It works in any web browser. Customers can use it from their own computer.

The menu bar across the top of every page shows **Home**, **Products**, **Sign Up** & **Sign In**. After you sign in, **Sign Up** & **Sign In** are replaced by **Cart**, **Orders** & **Sign Out**.

![Image of not being signed into our Webstore](./assets/image-1.png)
![Image of header after signing in](./assets/image-2.png)

### Creating an Account (new customers)

1. Click **Sign Up** in the menu bar at the top.
2. Fill in every box:
  - **FirstName** & **LastName**
  - **Username:** up to 20 characters, using letters, numbers, `.`, `_` or `-`
  - **Password:** at least 8 characters
  - **Email**, **Address**, **City**, **State** & **PostalCode**
3. Click the **Sign Up** button at the bottom.
4. If you see *"Could not create the account"*, try a different username or a longer password. If it still fails, contact support.

### Creating an Account (New Customers)

1. Click **Sign Up** in the menu bar at the top.
2. Fill in every box:
  - **FirstName** & **LastName**
  - **Username:** up to 20 characters, using letters, numbers, `.`, `_` or `-`
  - **Password:** at least 8 characters
  - **Email**, **Address**, **City**, **State** & **PostalCode**
3. Click the **Sign Up** button at the bottom.
4. If you see *"Could not create the account"*, try a different username or a longer password. If it still fails, contact support.
