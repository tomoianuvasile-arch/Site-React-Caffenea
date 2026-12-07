
import { useEffect, useState } from "react";

function Ceas() {
  const [ora, setOra] = useState(() => new Date());

  useEffect(() => {
    const idCronometru = setInterval(() => {
      setOra(new Date());
    }, 1000);

    return () => {
      clearInterval(idCronometru);
    };
  }, []);

  const oraCurenta = ora.getHours();
  let mesaj = "Acum suntem închiși. Vă așteptăm de la 08:00.";

  if (oraCurenta >= 8 && oraCurenta < 20) {
    mesaj = "Acum suntem deschiși.";
  }

  return (
    <div className="ceas">
      <p>Ora exactă: {ora.toLocaleTimeString("ro-RO")}</p>
      <p>{mesaj}</p>
    </div>
  );
}

export default Ceas;
