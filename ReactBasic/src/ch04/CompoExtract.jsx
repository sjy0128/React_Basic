function getImageUrl(imageId, size = 's') {
  return (
    'https://i.imgur.com/' +
    imageId +
    size +
    '.jpg'
  );
}

function Profile(props) {
    return (
        <section className="profile">
            <h2>{props.name}</h2>
            <img
                className="avtar"
                src={getImageUrl(props.img)}
                alt={props.name}
                width={70}
                height={70}
            />
            <ul>
                <li>
                    <b>Profession: </b>
                    {props.profession}
                </li>
                <li>
                    <b>Awards: {props.awards.length} </b>
                    ({props.awards.join(", ")})
                </li>
                <li>
                    <b>Discovered: </b>
                    {props.discovered}
                </li>
            </ul>
        </section>
    );
}

export default function Gallery() {
    return (
        <>
            <h1>Notable Scientists</h1>
            <Profile
                name="Maria Skłodowska-Curie"
                img="szV5sdG"
                profession="physiccist and chemist"
                awards={["Nobel Prize in Physics", "Nobel Prize in Chemistry", "Davy Medal", "Matteucci Medal"]}
                discovered="polonuim (dchemical element"
            />
            <Profile
                name="Katsuko Saruhashi"
                img="YfeOqp2"
                profession="geochemist"
                awards={["Miyake Prize for geochemistry", "Tanaka Prize"]}
                discovered="a method for measuring carbon dioxide in seawater"
            />
        </>
    );
}