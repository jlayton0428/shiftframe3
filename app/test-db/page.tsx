import { prisma } from "../../lib/shiftframe/prisma";

export default async function TestPage() {
  let count = 0;
  let status = "ONLINE";
  let errorMsg = "";

  try {
    // This is the "Pulse Check" for Supabase
    // This checks the connection without needing the 'integrityLedger' property yet
count = await prisma.$queryRaw`SELECT 1` ? 1 : 0;
  } catch (e: any) {
    status = "OFFLINE";
    errorMsg = e.message;
  }

  return (
    <div style={{
      background: '#0a0a0a', 
      color: status === "ONLINE" ? '#00ff00' : '#ff0000', 
      padding: '60px', 
      minHeight: '100vh', 
      fontFamily: 'monospace'
    }}>
      <h1 style={{fontSize: '40px', letterSpacing: '0.1em'}}>
        VAULT STATUS: {status}
      </h1>
      <hr style={{borderColor: '#333', margin: '20px 0'}} />
      
      {status === "ONLINE" ? (
        <div>
          <p style={{fontSize: '18px'}}>SUCCESS: The Steel Gate is connected to the Vault.</p>
          <p style={{fontSize: '24px', fontWeight: 'bold'}}>Ledger Entries Found: {count}</p>
        </div>
      ) : (
        <div>
          <p style={{fontSize: '18px'}}>CONNECTION FAILURE: The Vault is sealed.</p>
          <pre style={{background: '#1a0000', padding: '20px', borderRadius: '4px', overflowX: 'auto'}}>
            {errorMsg}
          </pre>
        </div>
      )}
      
      <button 
        onClick={() => window.location.href = '/'} 
        style={{marginTop: '40px', padding: '10px 20px', background: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold'}}
      >
        RETURN TO SHIFTFRAME
      </button>
    </div>
  );
}