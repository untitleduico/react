import type React from "react";

/**
 * The props of any element: React types these as `any`. With `unknown`, the
 * type guards below stop narrowing to component types.
 */
type AnyProps = React.ComponentProps<React.ElementType>;

type ReactComponent = React.FC<AnyProps> | React.ComponentClass<AnyProps, AnyProps>;

/**
 * Checks if a given value is a function component.
 */
export const isFunctionComponent = (component: AnyProps): component is React.FC<AnyProps> => {
    return typeof component === "function";
};

/**
 * Checks if a given value is a class component.
 */
export const isClassComponent = (component: AnyProps): component is React.ComponentClass<AnyProps, AnyProps> => {
    return typeof component === "function" && component.prototype && (!!component.prototype.isReactComponent || !!component.prototype.render);
};

/**
 * Checks if a given value is a forward ref component.
 */
export const isForwardRefComponent = (component: AnyProps): component is React.ForwardRefExoticComponent<AnyProps> => {
    return typeof component === "object" && component !== null && component.$$typeof.toString() === "Symbol(react.forward_ref)";
};

/**
 * Checks if a given value is a valid React component.
 */
export const isReactComponent = (component: AnyProps): component is ReactComponent => {
    return isFunctionComponent(component) || isForwardRefComponent(component) || isClassComponent(component);
};
