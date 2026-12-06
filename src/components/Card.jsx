function Card({ name, image, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={image || null} alt={name} />
      <p style={{ textTransform: "capitalize" }}>{name}</p>
    </div>
  );
}

export default Card;
