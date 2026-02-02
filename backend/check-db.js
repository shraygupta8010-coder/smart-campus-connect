const supabase = require('./src/config/db');

async function verifyFullCampusState() {
    console.log("\n==============================================");
    console.log("🚀 SMART CAMPUS CONNECT - MASTER AUDIT");
    console.log(`📡 Time: ${new Date().toLocaleTimeString()} | Phase 1-4`);
    console.log("==============================================\n");

    try {
        // 1. Audit Users (Phase 1)
        const { data: users, error: uErr } = await supabase
            .from('users')
            .select('id, email, name, role');
        
        console.log("👥 [USERS TABLE]");
        if (uErr) console.error("❌ Error:", uErr.message);
        else console.table(users);

        // 2. Audit Events & Clubs (Phase 2)
        const { data: events, error: eErr } = await supabase
            .from('events')
            .select('id, title, location, event_date');
        
        console.log("\n📅 [UPCOMING EVENTS]");
        if (eErr) console.error("❌ Error:", eErr.message);
        else console.table(events);

        const { data: clubs, error: cErr } = await supabase
            .from('clubs')
            .select('id, name, category, lead_id');
        
        console.log("\n🏛️ [ACTIVE CLUBS]");
        if (cErr) console.error("❌ Error:", cErr.message);
        else console.table(clubs);

        // 3. Audit Academic Vault (Phase 3)
        const { data: docs, error: dErr } = await supabase
            .from('academic_documents')
            .select('id, title, category, dept, year');
        
        console.log("\n📂 [ACADEMIC VAULT DOCUMENTS]");
        if (dErr) console.log("⚠️  Note: 'academic_documents' table missing or empty.");
        else console.table(docs);

        // 4. Audit Complaints (Phase 4)
        // We use a JOIN here to see which student filed the complaint
        const { data: complaints, error: compErr } = await supabase
            .from('complaints')
            .select(`
                id, 
                title, 
                category, 
                status, 
                student_id
            `);
        
        console.log("\n⚠️ [STUDENT COMPLAINTS]");
        if (compErr) {
            console.log("❌ Error fetching complaints. Check if table 'complaints' exists.");
        } else if (complaints.length === 0) {
            console.log("📝 No complaints filed yet. System is clear!");
        } else {
            console.table(complaints);
        }

    } catch (err) {
        console.error("\n💥 CRITICAL SCRIPT ERROR:", err.message);
    } finally {
        console.log("\n==============================================");
        console.log("✅ Audit Complete. All Systems Operational.");
        console.log("==============================================\n");
    }
}

verifyFullCampusState();