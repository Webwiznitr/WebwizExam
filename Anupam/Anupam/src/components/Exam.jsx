import { useEffect, useState } from "react"

export const Exam = () => {
    const url = 'https://dummyjson.com/users'
    const [data, setData] = useState([]);
    const [query, setQuery] = useState('');

    const fetchData = async () => {
        try {
            const response = await fetch(url);
            const result = await response.json();
            setData(result.users || []);
        } catch (error) {
            console.error('Error fetching data:', error);
            setData([]);
        }
    }

    useEffect(() => {
        fetchData();
    }, [])

    const search = (items) => {
        if (!query) return items;
        
        return items.filter((item) => {
            return Object.keys(item).some((key) => {
                const value = item[key];
                return value && value.toString().toLowerCase().includes(query.toLowerCase());
            });
        });
    }

    //hi
    return (
        <div>
            <input 
                className='border border-black' 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
            />   
            <div>
                {search(data).map((user) => (
                    <div key={user.id}>
                        {user.username}
                    </div>
                ))}
            </div>
        </div>
    )
}