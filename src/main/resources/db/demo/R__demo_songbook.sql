-- Public demo only (application-demo.properties adds this folder).
-- The three songs from V4 are still under copyright, so the public site doesn't show them.
DELETE FROM song WHERE artist_id IN
  (SELECT id FROM artist WHERE name IN ('Neil Young', 'Simon & Garfunkel', 'Fleetwood Mac'));
DELETE FROM artist WHERE name IN ('Neil Young', 'Simon & Garfunkel', 'Fleetwood Mac');
