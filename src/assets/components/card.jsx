import '../../App.css';

const CardFunc = (props) => {
    return <>
        <div className="card">
            <div className="price-role-div">
                <div className="top">
                    <p>{props.Pay}</p>
                    <i class="fa-regular fa-bookmark"></i>
                    <h1>hhjj</h1>
                </div>
                <div className="main">
                    <h1>{props.Role[0]} {props.Role[1]}</h1>
                </div>
            </div>
            <div className="bottom">
                <div className="align-cont">
                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQwAAACUCAMAAABREOc7AAAAY1BMVEX///8AAAD8/Pz19fX5+fmysrLc3Nxzc3O3t7fR0dHHx8dYWFh2dnbw8PCYmJjj4+OpqamQkJDp6emIiIijo6O9vb2AgIAZGRkPDw9nZ2dFRUUsLCwzMzM8PDwnJydPT08gICB6m+B9AAADrUlEQVR4nO3a64KyKhQG4EEFRVMxD4mHnPu/yq3fNJMZlmkltt/ndxPLNbBYSF9fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAi1n7tSPoGIa1dggtw/HXDsHy/VRwHZJBxarDGz5zE1vyVYP45VYrDm4yV8haBlos1K8vTlb7n4SuiBtSx6m5VgQDvKpXGdd3k1geCfEoN1YJQIF5JF1hVJHJmrR2afj+0cfsbXJ881bip5lXfHeZOARs9W2sx4wICd45S1lSV/8SQUjumDpspWe0DYq9azCTeuRPocdO2uO2UXlv2NQM03Szw18i8jLTZCftYV1kwYvnquGHPOlNCVJ6gU6V4sQvu9jcVw5hhi7dlb1MkHrn6FUpfhhZF9z369Zum4ioPyW6NRm9NPfzJT/hvaZ+mlxEsrzMRL6jbyvWD3KP/yLcvaCUMRrbBRnII65f1TwJ5U+M0ZOPBaYbe81xmAlSCabL+UMhOEX51M2EJU19nQhCGtfX5vyhkOa/yXhWlIYjD4o8tKSuleLkd5E8ZWYYlsXjkUTk5av7mMUM8RdttrABMvdceOpEtJWioc8J+JXYeWHLBSXeDLmTVWOZIE2maVNxwYjPEZdzm649d4LRKdFlOdG8VJywftDOjC8wOQ3s8SnRpjim2jYVA7Ift/1o0QidaNfkY2no1AnX8CimFl6G/sg6sdxINqU6Bb88J9R9A+mRl8EXU0MPhVeUN6dEN9G2Myk61jD+eMpfpXZ5uJeI9qssnTtNhejqEZKbnzcMFn3fTUPbXxUbaCqG6uvnGD2tmXtG5fXnFSpNrgcfw1X1TypWurXnaXxr/zw7eNk2moqhWP04ccrPJ8t2QrhOMG1KtE2FLbbSVAyNPmKRBUJQSoVIYvt2I3HxZ5E2N6UPY83Up5zEo1r8qGKmdFoVmMZ2NbopnSG4/4gT5ZFWN6VzqOvnjFQIrd/kTZM9JRX63ZTOYe0WJyKvdtuuFH/Mpck4err8/Go5a9kyKTK62aZCYUkB9YKPKBVn12fWiXJbbPP8cYOYchpX0PimdD5+dSM8wUGEn1QqzqaeRc8KvW9Kl6AjF4Fj5Ic0FWq3bn4GDnW09ePHHWzq1Ki8Db7UfFQyKRXbuCld7n6v8W1v5Kb0CYLbL/WaIP3ApmKM4Yx3G3WUsk/dSdWMUD05ioB/aHt1k+XTwavhKkt9f8NvdxcyeJLJpmhklrjh/2tpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAZ/gPMngnbJo2+pEAAAAASUVORK5CYII="></img>
                </div>
                <div className="role">
                    <p>{props.Role[0]}</p>
                    <p>{props.Role[1]}</p>
                </div>
                <button className="btn">View</button>
            </div>
        </div>
    </>

}

export default CardFunc;