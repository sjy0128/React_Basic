import './styles.css';

function card(props) {
    return (
        <div className='card-content'>
            <h3>{props.title}</h3>
            {props.children}
        </div>
    );
}