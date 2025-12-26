import { useEffect,useState } from "react";
import axios from 'axios';
export const CombinedDataComponent = () => {
    const [combineData, setCombineData] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(
        ()=>{
            const fetchSequentialData = async () => {
                debugger
                try {
                    //Fetch Data Sequentially
                    const res1 = await axios.get('http://localhost:3001/users');
                    const res2 = await axios.get('http://localhost:3001/orders');

                    const data1 = res1.data;
                    const data2 = res2.data;
                    console.log(data1)
                    //combine data
                    setCombineData([...data1,...data2]);
                } catch (error) {
                    console.error('Error fetching data:',error);
                } finally {
                    setLoading(false);
                }
            }
            fetchSequentialData();
        }, []
    )
    if (loading){
        return <p>Loading....</p>;
    }
    return (
        <div>
            <h1>Combine Data</h1>
            <table>
                <thead style={{backgroundColor:"beige"}}>
                    <tr>
                        <th>
                            ID
                        </th>
                        <th>
                            Name
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        combineData.map(
                            (item,index) => (
                                <tr>
                                    <td>
                                        {
                                            item['id']
                                        }
                                    </td>
                                    <td>
                                        {
                                            item['name']
                                        }
                                    </td>
                                </tr>
                            )
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}