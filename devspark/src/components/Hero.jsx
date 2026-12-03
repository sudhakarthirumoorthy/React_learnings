function Hero(props) {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <h1>{props.title}</h1>
        <p>{props.description}</p>
        <button>{props.buttonText}</button>
      </div>

      <div className="hero-image">
        <img src={props.image} alt="Technology" />
      </div>

    </section>
  );
}

export default Hero;