export default function LoginSimple() {
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      background: 'linear-gradient(to bottom right, #3b82f6, #a855f7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      color: 'white'
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        padding: '40px',
        borderRadius: '10px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <h1>Abhyasika Management System</h1>
        <p>Study Room Management</p>
        <form style={{ marginTop: '20px' }}>
          <input 
            type="email" 
            placeholder="Email" 
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              borderRadius: '5px',
              border: 'none'
            }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              borderRadius: '5px',
              border: 'none'
            }}
          />
          <button style={{
            width: '100%',
            padding: '10px',
            background: 'linear-gradient(to right, #3b82f6, #a855f7)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
