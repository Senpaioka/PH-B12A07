import CardItem from './CardItem';


function CardBody({props, onCardClick, isClicked, progressList, completedList, onClickComplete}) {

    return (
        <div className="w-10/12 mx-auto">
            <h1 className="text-2xl font-bold py-5">Customer Tickets</h1>
            <div className="card_container grid grid-cols-1 md:grid-cols-7 gap-5">

                <div className="md:col-span-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {
                            props.map(item => <CardItem items={item} key={item.id} onCardClick={onCardClick} isClicked={isClicked}></CardItem>)
                        }

                    </div>
                </div>

                <div className="md:col-span-2">
                    <h1 className='text-2xl text-gray-700 font-bold pb-5'>Task Status</h1>

                    {
                        progressList.length > 0 ?
                        progressList.map(item => (
                            <div className="card bg-base-100 shadow-sm mt-3" key={item.id}>
                                <div className="card-body">
                                    <h2 className="card-title text-md font-bold">{item.title}</h2>
                                    <button onClick={() => onClickComplete(item.id)} className='btn bg-green-600 text-white'>Complete</button>
                                </div>
                            </div>
                        ))
                        : <p>Select a ticket to add to Task Status</p>
                    }
                

                     <h1 className='text-2xl text-gray-700 font-bold py-5'>Resolved Task</h1>

                    {
                    completedList.length > 0 ?
                    completedList.map(item => (
                        <div className="card shadow-sm bg-blue-100 mt-3" key={item.id}>
                            <div className="card-body">
                                <h2 className="card-title">{item.title}</h2>
                            </div>
                        </div>
                    ))
                    : <p>No resolved tasks yet.</p>
                    }

                </div>
            </div>
        </div>
    )
}

export default CardBody;