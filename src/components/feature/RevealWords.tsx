import { cloneElement, Fragment, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';

/** Wraps each word of a headline so that they rise in one after another. */
export default function RevealWords({ children }: { children: ReactNode }) {
  let order = 0;
  const wrap = (node: ReactNode): ReactNode => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map((part, i) =>
        part.trim() ? (
          <span key={i} className="word" style={{ animationDelay: `${order++ * 70}ms` }}>
            {part}
          </span>
        ) : (
          part
        ),
      );
    }
    if (Array.isArray(node)) return node.map((child, i) => <Fragment key={i}>{wrap(child)}</Fragment>);
    if (isValidElement(node)) {
      const element = node as ReactElement<{ children?: ReactNode }>;
      return element.props.children ? cloneElement(element, {}, wrap(element.props.children)) : element;
    }
    return node;
  };
  return <>{wrap(children)}</>;
}
