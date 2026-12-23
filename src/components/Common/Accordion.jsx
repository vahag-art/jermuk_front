"use client";

import { useState } from "react";

export default function Accordion({ items, locale, idPrefix, showPosition = false, headingLevel: Heading = "h4" }) {
  const [openId, setOpenId] = useState(items[0]?._id ?? null);

  function toggleItem(id) {
    setOpenId((currentId) => (currentId === id ? null : id));
  }

  return (
    <div className="panel-group">
      {items.map((item) => {
        const isOpen = openId === item._id;
        const titleId = `${idPrefix}-title-${item._id}`;
        const answerId = `${idPrefix}-answer-${item._id}`;

        return (
          <div className="panel panel-default" key={item._id}>
            <div className="panel-heading">
              <Heading className="panel-title">
                <a
                  id={titleId}
                  href={`#${answerId}`}
                  role="button"
                  className={isOpen ? undefined : "collapsed"}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={(event) => {
                    event.preventDefault();
                    toggleItem(item._id);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === " ") {
                      event.preventDefault();
                      toggleItem(item._id);
                    }
                  }}
                >
                  <span className="panel-title">{showPosition && <>{item.pos}. </>}{item.title?.[locale]}</span>
                  <i className="pull-left ion ion-plus" aria-hidden="true" />
                </a>
              </Heading>
            </div>
            <div
              className="panel-collapse"
              id={answerId}
              aria-labelledby={titleId}
              role="region"
              hidden={!isOpen}
            >
              {item.content != null ? (
                <div className="panel-body">{item.content}</div>
              ) : (
                <div
                  className="panel-body"
                  dangerouslySetInnerHTML={{ __html: item.description?.[locale] ?? "" }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
