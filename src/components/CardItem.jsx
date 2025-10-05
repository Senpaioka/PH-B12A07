import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle} from "@fortawesome/free-solid-svg-icons";
import { faCalendar } from '@fortawesome/free-regular-svg-icons'

function CardItem({items, onCardClick}) {

    const priorityColors = {
        High: 'text-red-500',
        Medium: 'text-yellow-500',
        Low: 'text-green-500'
    };


    return (
        <div onClick={() => onCardClick(items.id)} className="card bg-base-100 shadow-sm cursor-pointer">
            <div className="card-body">
                <div className="flex justify-between items-start">
                    <h2 className="card-title font-bold text-xl">{items.title}</h2> 
                    {
                         <div className={`badge ${items.status === "Open" ? "bg-green-200": "bg-yellow-200"} rounded-full px-3 py-2 flex items-center gap-2 whitespace-nowrap`}><FontAwesomeIcon className={`${items.status === "Open" ? "text-green-500" : "text-yellow-500"}`} icon={faCircle} />{items.status}</div>
                    }                      
                </div>

                <p className='text-base text-gray-600'>{items.description}</p>
                
                <div className="card-actions justify-between items-center">
                    <div className="badge border-0 py-2">
                        <span># {items.id}</span>
                        {
                            <p className={priorityColors[items.priority] || 'text-gray-500'}>{`${items.priority.toUpperCase()} PRIORITY`}</p>
                        }
                    </div>
                    <div className="badge border-0 py-2">
                        <p className='text-sm text-gray-600'>{items.customer}</p>
                        <span className='text-sm text-gray-600'><FontAwesomeIcon icon={faCalendar} /> {items.createdAt}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CardItem;