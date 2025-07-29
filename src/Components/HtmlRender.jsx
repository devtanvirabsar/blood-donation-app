import React from 'react';

const HtmlRender = ({ content }) => {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

export default HtmlRender;
