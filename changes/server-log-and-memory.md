section: Security

**The optional backend can no longer be filled or stopped by one visitor.** Every refused request (404, 413, 429 …)
wrote a log row of up to 15 KB, the address and headers being the visitor's, so one visitor could fill the disk and
stop logins and saving for everyone; the log now keeps only the server's own messages (a failed email, a limit
reached, a setting missing, one line per start). Nine parallel reads of one full account (12,000 rows) stopped the
server in its 512 MB; progress is now read as plain SQL rows, and `deploy/docker-compose.yml` sets `GOMEMLIMIT`. The
backend tests count the log rows and measure the memory. Saving by email is off on this site; for a fork that runs the
backend: rebuild it (`docker compose -f deploy/docker-compose.yml up -d --build`).
