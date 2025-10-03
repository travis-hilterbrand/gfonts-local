import "@fontsource/lato/300.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css";

function App() {
  return (
    <div
      style={{
        margin: 16,
        fontFamily: "'Lato', system-ui, Avenir, Helvetica, Arial, sans-serif",
      }}
    >
      <div>Lato</div>
      <div style={{ fontWeight: 300 }}>Lato - 300</div>
      <div style={{ fontWeight: 400 }}>Lato - 400</div>
      <div style={{ fontWeight: 700 }}>Lato - 700</div>
      <div style={{ fontWeight: 900 }}>Lato - 900</div>
    </div>
  );
}

export default App;
