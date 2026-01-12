import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://jvdziupyobilnabmukit.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjdmMTVjMjg2LTdlYTYtNDM3NC1hYjE1LTMyMGUyYzAwZTdhZCJ9.eyJwcm9qZWN0SWQiOiJqdmR6aXVweW9iaWxuYWJtdWtpdCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzYzMjc4ODAwLCJleHAiOjIwNzg2Mzg4MDAsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.37u815FD8FphdEKDCIVU-KBxggVyR1zaaiNKhOwlkzc';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };