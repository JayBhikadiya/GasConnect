require("dotenv").config();
const bcrypt=require("bcryptjs");
const db=require("./database");
if(!db.prepare(`SELECT id FROM users WHERE consumer_id=?`).get("GC102458")){
  const hash=bcrypt.hashSync("Demo@123",12);
  const u=db.prepare(`INSERT INTO users(consumer_id,name,email,phone,password_hash,preferred_language) VALUES(?,?,?,?,?,?)`)
    .run("GC102458","Jay Bhikadiya","jay@example.com","+919800000010",hash,"en");
  const userId=u.lastInsertRowid;
  db.prepare(`INSERT INTO connections(user_id,connection_type,meter_number,address,status,connection_date,last_meter_reading) VALUES(?,?,?,?,?,?,?)`)
    .run(userId,"Domestic PNG","GM458921","Vadodara, Gujarat","ACTIVE","2022-01-12",2458);
  const insertBill=db.prepare(`INSERT INTO bills(user_id,bill_month,bill_number,amount,due_date,status,units) VALUES(?,?,?,?,?,?,?)`);
  [
    ["August 2026","INV-2026-08-102458",1240,"2026-08-28","UNPAID",38],
    ["July 2026","INV-2026-07-102458",980,"2026-07-28","PAID",31],
    ["June 2026","INV-2026-06-102458",1110,"2026-06-28","PAID",35],
    ["May 2026","INV-2026-05-102458",1050,"2026-05-28","PAID",33]
  ].forEach(b=>insertBill.run(userId,...b));
  const july=db.prepare(`SELECT id FROM bills WHERE bill_number=?`).get("INV-2026-07-102458");
  const june=db.prepare(`SELECT id FROM bills WHERE bill_number=?`).get("INV-2026-06-102458");
  db.prepare(`INSERT INTO payments(user_id,bill_id,transaction_id,amount,method,status,created_at) VALUES(?,?,?,?,?,?,?)`)
    .run(userId,july.id,"TXN458120",980,"UPI","SUCCESS","2026-07-20 10:15:00");
  db.prepare(`INSERT INTO payments(user_id,bill_id,transaction_id,amount,method,status,created_at) VALUES(?,?,?,?,?,?,?)`)
    .run(userId,june.id,"TXN457852",1110,"CARD","SUCCESS","2026-06-19 12:10:00");
  
  // Insert technicians
  const t1=db.prepare(`INSERT INTO technicians(name,email,phone,specialization,availability_status) VALUES(?,?,?,?,?)`)
    .run("Rajesh Kumar","rajesh.kumar@gasconnect.com","+919876543210","Meter Inspection","AVAILABLE");
  const t2=db.prepare(`INSERT INTO technicians(name,email,phone,specialization,availability_status) VALUES(?,?,?,?,?)`)
    .run("Priya Singh","priya.singh@gasconnect.com","+919876543211","Connection Transfer","ASSIGNED");
  
  db.prepare(`INSERT INTO service_requests(user_id,request_number,type,description,status,current_step,technician_id,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)`)
    .run(userId,"SR-458921","Gas Meter Inspection","Routine meter inspection","IN_PROGRESS",3,t1.lastInsertRowid,"2026-08-16 09:00:00","2026-08-21 11:00:00");
  db.prepare(`INSERT INTO service_requests(user_id,request_number,type,description,status,current_step,technician_id,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)`)
    .run(userId,"SR-1787628051831","Connection Transfer","I want to transfer my gas connection from Kosamba ti Ankaleshwar.","SUBMITTED",1,t2.lastInsertRowid,"2026-08-20 14:00:00","2026-08-20 14:00:00");
  
  db.prepare(`INSERT INTO complaints(user_id,complaint_number,type,description,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?)`)
    .run(userId,"CMP-458921","Incorrect Bill Amount","Bill appears higher than expected","IN_PROGRESS","2026-08-15 09:00:00","2026-08-20 15:00:00");
  db.prepare(`INSERT INTO refunds(user_id,payment_id,refund_number,amount,status,expected_date) VALUES(?,?,?,?,?,?)`)
    .run(userId,july.id,"RF458921",980,"PROCESSING","2026-08-24");
}
console.log("Seed complete.");
