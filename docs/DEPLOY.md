# Put the site online (Oracle Cloud free server)

For the site owner. Plain steps. Files for this are in the `deploy/` folder.

**What you get:** the public site and the admin (`/admin`) on one free Oracle server, with HTTPS, a daily backup, and automatic security updates.

**What it costs:** the server is free ("Always Free"). You pay only for the domain name. Email alerts (Resend) have a free plan.

**What stays the same:** the site code, the database (one SQLite file) and the uploaded pictures. They live on the server's disk in `/var/lib/ais`.

## 1. What to sign up for

| What | For | Cost |
|---|---|---|
| Oracle Cloud account (Always Free) | The server | Free. A card is asked only to prove you are real. |
| A domain name (GoDaddy, Namecheap, etc.) | Your web address | Yearly fee. You may already have one. |
| Resend (later) | Emails when a lead arrives | Free plan |

Oracle sign-up tips:

- **Pick your home region carefully.** You cannot change it later. Choose the one closest to your visitors (for India: Mumbai or Hyderabad).
- Free "Ampere A1" servers are sometimes out of stock in a region. If the create step says "out of capacity", try again later or at another time of day.
- Use real details. A wrong name or address on the card often makes sign-up fail.
- A small hold (about 1 dollar or 2 rupees) may show on the card and is returned.

## 2. Create the server

1. In Oracle Cloud, open **Compute > Instances > Create instance**.
2. Name: `ais`.
3. Image: **Canonical Ubuntu 24.04** (22.04 also works).
4. Shape: **Ampere (VM.Standard.A1.Flex)**. Set **2 OCPU and 12 GB memory**. This is enough and stays in the free limit.
5. Networking: keep "Assign a public IPv4 address" ticked.
6. SSH keys: choose **Generate a key pair** and **download both files** (private and public). Keep the private key safe. Oracle cannot give it again.
7. Click **Create**. Wait for the state "Running". Copy the **Public IP address**.

Make the IP permanent: **Networking > IP management > Reserved public IPs**, then attach one to the server. Otherwise the IP can change when the server is rebuilt.

## 3. Open the web ports (Oracle firewall)

Oracle has its own firewall outside the server. Open ports 80 and 443 there, or the site will not load.

1. Open the server page, click its **Subnet**, then the **Security List** (Default).
2. **Add Ingress Rules**, two rules:
   - Source CIDR `0.0.0.0/0`, protocol TCP, destination port `80`.
   - Source CIDR `0.0.0.0/0`, protocol TCP, destination port `443`.
3. Save. (Port 22 for SSH is already open.)

The server's own firewall is set up by the setup script.

## 4. Point your domain to the server

At your domain company, in DNS settings, add:

| Type | Name | Value |
|---|---|---|
| A | `@` | the server's public IP |
| A | `www` | the server's public IP |

Wait 5 to 30 minutes. The HTTPS certificate is made only after the domain points to the server.

## 5. Connect from your Mac

Put this in `~/.ssh/config` (make the file if it does not exist). Change the three values:

```
Host ais-prod
    HostName YOUR_SERVER_IP
    User ubuntu
    IdentityFile ~/.ssh/YOUR_PRIVATE_KEY_FILE
```

Keep the key file private: `chmod 600 ~/.ssh/YOUR_PRIVATE_KEY_FILE`. Test it with `ssh ais-prod`, then type `exit`. The deploy scripts only use this name (`ais-prod`). They never read your key.

## 6. Set up the server (once)

Run on your Mac, in the project folder:

```
scp deploy/setup-server.sh deploy/env.example deploy/Caddyfile.example ais-prod:
ssh ais-prod
sudo bash setup-server.sh
```

It takes a few minutes. It installs Node 24, Caddy (HTTPS), a firewall, fail2ban, automatic security updates, and makes the `ais` user and the folders. You can run it again safely.

Still on the server, fill the settings file:

```
sudo cp env.example /etc/ais/env
sudo nano /etc/ais/env
```

- Make a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` and paste it as `ADMIN_SECRET=`.
- Set `NEXT_PUBLIC_SITE_URL=https://your-domain`.
- Save (Ctrl+O, Enter, Ctrl+X). The file is private (mode 600). Do not paste its content anywhere.

Set the domain for HTTPS:

```
sudo cp Caddyfile.example /etc/caddy/Caddyfile
sudo nano /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Change `example.com` to your domain (3 places). Then `exit`.

## 7. First deploy

On your Mac, in the project folder:

```
bash deploy/deploy.sh ais-prod https://your-domain
```

It uploads the files, builds on the server (a few minutes), starts the site, and checks that it answers. The build runs on the server so it matches the server's system.

## 8. Create the first super admin

```
ssh -t ais-prod sudo bash /srv/ais/deploy/admin-create.sh
```

It asks for email, name and a password. Or, for a random password that is not shown on screen:

```
ssh -t ais-prod sudo bash /srv/ais/deploy/admin-create.sh --random --email you@example.com
ssh -t ais-prod sudo cat /var/lib/ais/admin-initial-password.txt
ssh ais-prod sudo rm /var/lib/ais/admin-initial-password.txt
```

Open `https://your-domain/admin`, sign in, and change the password. Add a second super admin so you are never locked out. See `docs/ADMIN.md` for using the admin.

## 9. Lead emails (Resend), later

1. Make a Resend account. Add your domain there and add the DNS records it shows. Wait until it says "Verified".
2. Make an API key.
3. On the server: `sudo nano /etc/ais/env` and fill `RESEND_API_KEY`, `LEAD_NOTIFY_TO` (your inbox) and `LEAD_FROM` (for example `AI GreenTick <leads@your-domain>`). Remove the `#` at the start of those lines.
4. `sudo systemctl restart ais`.

This works only once the code that sends the email is part of the site. Until then, leads are still saved in **Form data** in the admin.

## 10. Update the site

After any change to the code, on your Mac:

```
bash deploy/deploy.sh ais-prod https://your-domain
```

Admin edits (text, pictures, leads) are in `/var/lib/ais` and are never touched by a deploy.

Server problems? Look at the log:

```
ssh ais-prod sudo journalctl -u ais -n 100
```

## 11. Backups and restore

**Automatic:** every day at 02:30 (server time) the server saves a copy of the database and the pictures to `/var/lib/ais/backups-daily/`. Files older than 14 days are deleted. Check it ran: `ssh ais-prod systemctl list-timers ais-backup.timer`. Run one now: `ssh ais-prod sudo systemctl start ais-backup.service`.

**Important:** these copies sit on the same server. If the server is lost, they are lost. Copy them to another place. This is not set up yet (a TODO in `deploy/backup.sh`). Simple option now: download them to your Mac once a week:

```
rsync -az --rsync-path="sudo -u ais rsync" ais-prod:/var/lib/ais/backups-daily/ ~/ais-backups/
```

(The folder is private to the `ais` user, so rsync runs as that user.)

The admin's own **Backups** page also works. It keeps its copies in `/var/lib/ais/backups/`.

**Restore** (use the backup you want, example date 20261223-023000):

```
ssh ais-prod
sudo systemctl stop ais
sudo -u ais cp /var/lib/ais/app.db /var/lib/ais/app.db.before-restore
sudo -u ais rm -f /var/lib/ais/app.db-wal /var/lib/ais/app.db-shm
gunzip -c /var/lib/ais/backups-daily/app-20261223-023000.db.gz | sudo -u ais tee /var/lib/ais/app.db > /dev/null
sudo -u ais tar -xzf /var/lib/ais/backups-daily/uploads-20261223-023000.tar.gz -C /var/lib/ais
sudo systemctl start ais
```

The last `tar` line is only needed to bring back pictures. Everyone is signed out after a restore. To undo, put `app.db.before-restore` back the same way. Try a restore once on a quiet day, so you know it works.

## 12. Smoke-test checklist (after the first deploy and after big changes)

Public site:

- [ ] `https://your-domain` opens with a padlock. `http://` jumps to `https://`. `www` jumps to the main address.
- [ ] Home, Pricing, Contact, Book a Demo, About open. No broken pictures.
- [ ] Check on a phone.
- [ ] Send a test message on the Contact form. It shows up in `/admin` under Form data.

Admin:

- [ ] `/admin` asks for sign-in. Sign-in works.
- [ ] Change one text, **Save draft**, **Publish**. Reload the public page: it changed.
- [ ] Upload a small picture. It shows.
- [ ] Add a second super admin. Sign in with it in a private window.

Server:

- [ ] Reboot test: `ssh ais-prod sudo reboot`, wait 2 minutes, the site is back by itself.
- [ ] `ssh ais-prod systemctl list-timers ais-backup.timer` shows a next run.
- [ ] After the first night, `ssh ais-prod sudo ls /var/lib/ais/backups-daily` shows files.

## If something goes wrong

| Problem | Try |
|---|---|
| Site does not load at all | Oracle security list ports 80 and 443 (section 3). DNS A record (section 4). |
| Browser says certificate error | DNS not pointing yet. Wait, then `sudo systemctl restart caddy`. Log: `sudo journalctl -u caddy -n 50`. |
| 502 error | The app is down. `sudo systemctl status ais` and `sudo journalctl -u ais -n 100`. |
| Cannot sign in to the admin | Domain must use `https`. `ADMIN_SECRET` must be set. Five wrong passwords lock an account for 15 minutes. |
| Build fails on the server | Memory. Run the deploy again. Check `free -h`. The setup adds 2 GB swap. |
| Locked out of ssh | Oracle console: use **Console connection**, or reboot from the instance page. |

## What the kit does not do

- Off-server backup (see section 11).
- Lead email code (section 9 only sets the keys).
- Staging server, zero-downtime deploys, or monitoring. If the site goes down, systemd restarts it, but nobody is told.
