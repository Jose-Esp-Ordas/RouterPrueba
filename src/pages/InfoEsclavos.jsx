import {useState,useEffect} from 'react'
import { useFirestore } from '../hooks/useFirestore';
import Navbar from '../components/Navbar';
import Tabla from '../components/Tabla';
import { useAuthContext } from '../context/AuthContext';

export const InfoEsclavos = () => {
    const { user } = useAuthContext();
    const userId = user?.uid
    const { documents, loading, error } = useFirestore( userId ? "users" : null);
    const [data, setData] = useState([]);
    useEffect(() => {
        setData(documents.map(doc => doc.email));
    }, [documents]);
    console.log(data);
  return (
    <>
        <Navbar />
        <h1 className=' text-2xl font-bold text-center mt-6 mb-4' >Información de tus Esclavos</h1>
        <Tabla info={data} />
    </>

  )
}

export default InfoEsclavos