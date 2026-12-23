import { Fragment } from 'react';

// Splits a heading into words so each can rise into place. Reads as normal text.
export default function Words({ text }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="word"><span style={{ '--i': i }}>{word}</span></span>
    </Fragment>
  ));
}
