const Card = ({ monster }) => {
  const { id, name, email } = monster;

  return (
    // <div key={id} className="card-container">
    //   <img
    //     alt={`Monster ${name}`}
    //     src={`https://robohash.org/${id}?set=set2&size=180x180`}
    //   />
    //   <h2>{name}</h2>
    //   <p>{email}</p>
    // </div>
    <div key={id} className="card-container">
      <img
        alt={`Monster ${name}`}
        src={`https://robohash.org/${id}?set=set2&size=180x180`}
      />
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
};

export default Card;
