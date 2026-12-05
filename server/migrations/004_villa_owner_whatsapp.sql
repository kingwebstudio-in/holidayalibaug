-- Villa owner WhatsApp routing and enquiry snapshot history.

ALTER TABLE villas
  ADD COLUMN IF NOT EXISTS owner_whatsapp_number text;

ALTER TABLE booking_enquiries
  ADD COLUMN IF NOT EXISTS villa_location text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS owner_whatsapp_number_snapshot text;

-- Expand allowed enquiry statuses while keeping legacy 'Pending' and 'Completed' valid.
ALTER TABLE booking_enquiries
  DROP CONSTRAINT IF EXISTS booking_enquiries_status_check;

ALTER TABLE booking_enquiries
  ADD CONSTRAINT booking_enquiries_status_check
  CHECK (status IN ('Pending', 'New', 'Contacted', 'In Discussion', 'Confirmed', 'Cancelled', 'Closed', 'Completed'));
