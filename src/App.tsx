import { useEffect, useRef, useState } from 'react';
import './App.css';
import { VentanaLienzo } from "react-ecosistema-unp/shared"
import { TablaRegistros } from "./components/TablaRegistros"
import { Routes, Route } from 'react-router-dom';

interface data {
  fistName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
}

function App() {
  const [data, setData] = useState<data[]>([]);
  const [limit, setLimit] = useState(30);
  const [skip, setSkip] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);


  const columns = [
    { key: "firstName", label: "Nombre", hasModal: true },
    { key: "lastName", label: "Apellido", hasModal: true },
    { key: "maidenName", label: "Apellido de soltera" },
    { key: "age", label: "Edad" },
    { key: "gender", label: "Género" },
    { key: "email", label: "Correo electrónico" },
    { key: "phone", label: "Teléfono" },
    { key: "username", label: "Usuario", hasModal: true },
    { key: "password", label: "Contraseña" },
    { key: "birthDate", label: "Fecha de nacimiento" }
  ];

  const hasFetched = useRef(false);


  //Carga inicial de la data al pintar el componente , mapeando la data para pintar solo la data que necesito apra el ejemplo
  useEffect(() => {

    if (hasFetched.current) return;
    hasFetched.current = true;
    const fetchData = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
        const json = await response.json();

        //Mapeo de datos para asegurar que solo pasen los campos necesarios
        const formatted = json.users.map((user: any) => ({
          firstName: user.firstName,
          lastName: user.lastName,
          maidenName: user.maidenName,
          age: user.age,
          gender: user.gender,
          email: user.email,
          phone: user.phone,
          username: user.username,
          password: user.password,
          birthDate: user.birthDate,
        }));

        setData((prevData) => [...prevData, ...formatted]);
        setSkip((prev) => prev + 1);
      } catch (error) {
        console.error("Error al traer usuarios:", error);
      }
    };

    fetchData();
  }, []);

  // Funcion que hace la peticion cada vez que se ejecuta el scroll al final de la pagina
  const fetchMoreData = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    try {
      const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
      const json = await response.json();

      if (json.users?.length > 0) {
        const formatted = json.users.map((user: any) => ({
          firstName: user.firstName,
          lastName: user.lastName,
          maidenName: user.maidenName,
          age: user.age,
          gender: user.gender,
          email: user.email,
          phone: user.phone,
          username: user.username,
          password: user.password,
          birthDate: user.birthDate,
        }));

        setData((prevData) => [...prevData, ...formatted]);
        setSkip((prev) => prev + 1);
      }
    } catch (error) {
      console.error("Error al cargar más usuarios:", error);
    } finally {
      setIsLoadingMore(false); // ✅ se libera el estado siempre
    }
  };



  // Función para renderizar contenido dinámico en el modal
  const renderModalContent = (row: Record<string, any>, column: any) => {
    if (column.key === "no_orden") {
      return (
        <div>
          <h4>Detalles de la Orden: {row.no_orden}</h4>
          <p>ID Evaluado: {row.id_evaluado}</p>
          <p>Nombre: {row.nombre_evaluado}</p>
          <p>Fecha de Asignación: {row.fecha_asignacion}</p>
        </div>
      );
    }

    if (column.key === "tipo_estudio") {
      return (
        <div>
          <h4>Tipo de Estudio: {row.tipo_estudio}</h4>
          <p>Descripción del estudio relacionado a {row.tipo_estudio}</p>
          <p>Nombre: {row.nombre_evaluado}</p>
        </div>
      );
    }

    return <p>No hay información adicional disponible.</p>;
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <VentanaLienzo>
              <TablaRegistros
                columns={columns}
                data={data}
                renderModalContent={renderModalContent}
                totalDias={50}
                enableColumnSearch={true}
                title="Subdirección de Evaluación de Riesgo"
                subtitle="Órdenes de trabajo"
                enableColumnSorter={true}
              // onLoadMore={fetchMoreData} // Parametro que habilita la busqueda activa de paginación con scroll
              />
            </VentanaLienzo>
          }
        />
      </Routes>
    </>
  )
}

export default App;
