const express=require("express");
const db=require("../db/database");
const auth=require("../middleware/auth");
const router=express.Router();
router.get("/faqs",(req,res)=>res.json([
 {q:"Why is my bill not visible?",a:"The portal should retry the utility billing source and show a clear sync status."},
 {q:"Payment debited but bill is unpaid?",a:"Keep the transaction ID and use payment reconciliation/support workflow."},
 {q:"How do I track a request?",a:"Open Service Requests and select Live Tracking."},
 {q:"How are refunds handled?",a:"Refunds are linked to the original payment and expose an expected date and status."}
]));
router.post("/chat",auth,(req,res)=>{
	const message=String(req.body?.message||"").trim().toLowerCase();
	if(!message) return res.status(400).json({error:"Please enter a message."});

	const bill=db.prepare(`SELECT bill_number,amount,due_date,status FROM bills WHERE user_id=? ORDER BY due_date DESC LIMIT 1`).get(req.user.id);
	const payment=db.prepare(`SELECT transaction_id,amount,status,created_at FROM payments WHERE user_id=? ORDER BY created_at DESC LIMIT 1`).get(req.user.id);
	const openRequests=db.prepare(`SELECT COUNT(*) AS count FROM service_requests WHERE user_id=? AND status NOT IN ('COMPLETED','CLOSED')`).get(req.user.id).count;
	let reply=`I can help with bills, payments, service requests, complaints, refunds, and account support. What would you like to check?`;

	if(/hello|hi|hey|namaste/.test(message)) reply=`Hello ${req.user.name}! How can I help with your gas services today?`;
	else if(/bill|due|amount|invoice/.test(message)) reply=bill
		? `Your latest bill ${bill.bill_number} is ${bill.status} for INR ${Number(bill.amount).toFixed(2)}, due on ${bill.due_date}.`
		: "I could not find a bill on your account.";
	else if(/payment|paid|transaction|debit/.test(message)) reply=payment
		? `Your latest payment ${payment.transaction_id} is ${payment.status}, for INR ${Number(payment.amount).toFixed(2)} on ${payment.created_at}.`
		: "I could not find a payment on your account.";
	else if(/request|technician|service|meter|connection/.test(message)) reply=`You have ${openRequests} open service request${openRequests===1?"":"s"}. Open Service Requests for tracking details or to create a new request.`;
	else if(/complaint|issue|problem|leak/.test(message)) reply="You can report an issue from Complaints. For a gas emergency or suspected leak, leave the property and call your local emergency service immediately.";
	else if(/refund|reversal/.test(message)) reply="Refunds are linked to the original payment. Open Refunds to see the current status and expected date.";
	else if(/human|agent|support|call|help/.test(message)) reply="Customer Care is available at 1800-123-4567. You can also use the Call Support button on this page.";

	res.json({reply});
});
module.exports=router;
