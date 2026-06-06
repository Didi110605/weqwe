import { Component } from 'react';

const SLIDES = [
  '/images/slider/slide1.svg',
  '/images/slider/slide2.svg',
  '/images/slider/slide3.svg',
  '/images/slider/slide4.svg',
];

/**
 * Слайдер (OOP): 4 изображения, автопрокрутка 3 с, кнопки вперёд/назад.
 */
export default class ImageSlider extends Component {
  static defaultProps = { interval: 3000 };

  state = { index: 0, paused: false };

  timer = null;

  componentDidMount() {
    this.startTimer();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.paused !== this.state.paused || prevState.index !== this.state.index) {
      this.startTimer();
    }
  }

  componentWillUnmount() {
    this.stopTimer();
  }

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  startTimer() {
    this.stopTimer();
    if (this.state.paused) return;
    this.timer = setInterval(() => {
      this.setState((s) => ({ index: (s.index + 1) % SLIDES.length }));
    }, this.props.interval);
  }

  go(i) {
    this.setState({ index: ((i % SLIDES.length) + SLIDES.length) % SLIDES.length });
  }

  render() {
    const { index, paused } = this.state;

    return (
      <div
        className="slider"
        onMouseEnter={() => this.setState({ paused: true })}
        onMouseLeave={() => this.setState({ paused: false })}
        onTouchStart={() => this.setState({ paused: true })}
        onTouchEnd={() => this.setState({ paused: false })}
      >
        <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {SLIDES.map((src, i) => (
            <img key={i} className="slider-slide" src={src} alt={`Слайд ${i + 1}`} width={390} height={219} />
          ))}
        </div>
        <button
          type="button"
          className="slider-btn slider-btn-prev"
          onClick={() => this.go(index - 1)}
          aria-label="Назад"
        >
          ‹
        </button>
        <button
          type="button"
          className="slider-btn slider-btn-next"
          onClick={() => this.go(index + 1)}
          aria-label="Вперёд"
        >
          ›
        </button>
        <div className="slider-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`slider-dot ${i === index ? 'active' : ''}`}
              onClick={() => this.go(i)}
              aria-label={`Слайд ${i + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }
}
