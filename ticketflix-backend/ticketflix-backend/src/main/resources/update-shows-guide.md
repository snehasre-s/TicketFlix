# How to Add Shows for Current Date

## Problem
The frontend defaults to showing today's date, but your database only has shows starting from tomorrow. This causes "no shows available" to appear.

## Solution
Run the SQL script to add shows for today (and keep doing this as dates progress).

## Steps to Execute

### Option 1: Using MySQL Command Line
```bash
mysql -u root -p ticketflix_db < add-current-shows.sql
```

### Option 2: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your database
3. Open the file `add-current-shows.sql`
4. Execute the script

### Option 3: Copy-Paste
1. Open the `add-current-shows.sql` file
2. Copy all the INSERT statements
3. Paste into your MySQL client
4. Execute

## Verification

After running the script, verify shows were added:

```sql
SELECT s.id, m.title, t.name as theater, sc.name as screen, 
       s.show_date, s.show_time, s.available_seats, s.is_active
FROM shows s
JOIN movies m ON s.movie_id = m.id
JOIN screens sc ON s.screen_id = sc.id
JOIN theaters t ON sc.theater_id = t.id
WHERE s.show_date = '2025-12-02'
ORDER BY m.title, s.show_time;
```

You should see approximately 10 new shows for December 2nd.

## Important Notes

⚠️ **Time Consideration**: All shows are scheduled for late evening/night (after 21:00 IST) to ensure they're still in the future when you test.

⚠️ **Screen IDs**: The script uses screen IDs 1-4. If your database has different screen IDs, you may need to adjust the script.

## Future Automation

Consider creating a scheduled job or admin feature to:
- Automatically generate shows for upcoming dates
- Clean up old shows
- Copy shows from one date to another
