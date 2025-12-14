import React from 'react';
import { ExamTopic } from './types';

// Simple Icons as SVG components
export const Icons = {
  Root: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18"/><path d="M12 3v18"/><path d="M16 16l4-4-4-4"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Matrix: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h.01"/><path d="M7 12h.01"/><path d="M7 17h.01"/><path d="M12 7h.01"/><path d="M12 12h.01"/><path d="M12 17h.01"/><path d="M17 7h.01"/><path d="M17 12h.01"/><path d="M17 17h.01"/></svg>
  ),
  Curve: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M7 14c2.5-4 5-8 9-2"/></svg>
  ),
  Calculus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
  ),
};

export const EXAM_TOPICS: ExamTopic[] = [
  {
    id: 1,
    title: "Exam 1: Roots of Equations",
    shortTitle: "Roots",
    description: "Finding where functions equal zero. Methods for solving non-linear equations.",
    color: "from-blue-500 to-cyan-500",
    icon: <Icons.Root />,
    topics: [
      { id: "bisection", title: "Bisection Method", description: "Bracketing method that repeatedly bisects an interval.", promptContext: "The Bisection method for finding roots." },
      { id: "false-pos", title: "False Position", description: "Improvement on bisection using linear interpolation.", promptContext: "The False Position (Regula Falsi) method." },
      { id: "newton", title: "Newton-Raphson", description: "Open method using derivative to converge faster.", promptContext: "The Newton-Raphson method for finding roots." },
      { id: "secant", title: "Secant Method", description: "Approximation of Newton's method without derivatives.", promptContext: "The Secant method for root finding." },
    ]
  },
  {
    id: 2,
    title: "Exam 2: Linear Algebra",
    shortTitle: "Linear Alg",
    description: "Solving systems of linear algebraic equations Ax = B.",
    color: "from-emerald-500 to-green-500",
    icon: <Icons.Matrix />,
    topics: [
      { id: "gauss", title: "Gaussian Elimination", description: "Systematic elimination of variables.", promptContext: "Naive Gaussian Elimination and with Partial Pivoting." },
      { id: "lu", title: "LU Decomposition", description: "Factoring a matrix into Lower and Upper triangular matrices.", promptContext: "LU Decomposition (Crout, Doolittle)." },
      { id: "gauss-seidel", title: "Gauss-Seidel", description: "Iterative method for solving linear systems.", promptContext: "The Gauss-Seidel iterative method." },
      { id: "matrix-inv", title: "Matrix Inversion", description: "Finding the inverse of a matrix numerically.", promptContext: "Numerical methods for Matrix Inversion." },
    ]
  },
  {
    id: 3,
    title: "Exam 3: Curve Fitting",
    shortTitle: "Fitting",
    description: "Fitting curves to data points via Regression and Interpolation.",
    color: "from-purple-500 to-pink-500",
    icon: <Icons.Curve />,
    topics: [
      { id: "least-squares", title: "Least Squares Regression", description: "Minimizing the sum of the squares of residuals.", promptContext: "Linear and Polynomial Least Squares Regression." },
      { id: "lagrange", title: "Lagrange Interpolation", description: "Polynomial interpolation passing through all points.", promptContext: "Lagrange Interpolating Polynomials." },
      { id: "splines", title: "Cubic Splines", description: "Piecewise polynomial interpolation.", promptContext: "Cubic Spline Interpolation." },
      { id: "newton-poly", title: "Newton's Interpolating Poly", description: "Divided difference approach to interpolation.", promptContext: "Newton's Divided Difference Interpolating Polynomials." },
    ]
  },
  {
    id: 4,
    title: "Exam 4: Calculus & ODEs",
    shortTitle: "Calculus",
    description: "Numerical Integration, Differentiation, and Differential Equations.",
    color: "from-orange-500 to-red-500",
    icon: <Icons.Calculus />,
    topics: [
      { id: "trap", title: "Trapezoidal Rule", description: "Integration using trapezoids.", promptContext: "The Trapezoidal Rule for numerical integration." },
      { id: "simpson", title: "Simpson's Rules", description: "Integration using parabolic arcs (1/3, 3/8).", promptContext: "Simpson's 1/3 and 3/8 Rules." },
      { id: "euler", title: "Euler's Method", description: "Basic method for solving ODEs.", promptContext: "Euler's method for ordinary differential equations." },
      { id: "rk4", title: "Runge-Kutta (RK4)", description: "High accuracy method for ODEs.", promptContext: "The 4th Order Runge-Kutta method." },
    ]
  }
];
