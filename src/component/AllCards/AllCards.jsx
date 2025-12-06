import Card from "../card/Card"
function AllCards({select}) {

    const data = {
        Daily: {
            Work: [5, 7],
            Play: [1, 2],
            Study: [0, 1],
            Exercise: [1, 1],
            Social: [1, 3],
            'Self Care': [0, 1]
        },
        Weekly: {
            Work: [32, 36],
            Play: [10, 8],
            Study: [4, 7],
            Exercise: [4, 5],
            Social: [5, 10],
            'Self Care': [2, 2]
        },
        Monthly: {
            Work: [103, 128],
            Play: [23, 29],
            Study: [13, 19],
            Exercise: [11, 18],
            Social: [21, 23],
            'Self Care': [7, 11]
        }
    }
    return (
        <div className="All-card-container">
            {
                Object.entries(data[select])
                    .map(([key, value], index) =>
                        <Card key={index} title={key} data={value} />
                    )
            }
        </div>
    )
}

export default AllCards