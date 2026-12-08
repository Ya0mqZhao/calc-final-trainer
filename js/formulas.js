/* The two-minute reference sheet. */
(function (global) {
  'use strict';

  global.FORMULAS = [
    {
      title: 'Derivative rules you will actually use',
      items: [
        { label: 'Power rule', tex: '\\frac{d}{dx}x^{n}=nx^{n-1}' },
        { label: 'Chain rule', tex: '\\frac{d}{dx}f(g(x))=f\'(g(x))\\,g\'(x)' },
        { label: 'Product', tex: '(uv)\'=u\'v+uv\'' },
        { label: 'Quotient', tex: '\\left(\\frac{u}{v}\\right)\'=\\frac{u\'v-uv\'}{v^{2}}' },
        { label: 'The three you forget', tex: '\\frac{d}{dx}\\sin x=\\cos x,\\quad \\frac{d}{dx}\\cos x=-\\sin x,\\quad \\frac{d}{dx}\\ln x=\\frac{1}{x}' },
        { label: 'Exponential', tex: '\\frac{d}{dx}e^{x}=e^{x},\\qquad \\frac{d}{dx}e^{kx}=ke^{kx}' },
        { label: 'Trig extras', tex: '\\frac{d}{dx}\\tan x=\\sec^{2}x,\\quad \\frac{d}{dx}\\sec x=\\sec x\\tan x' }
      ]
    },
    {
      title: 'Related rates — the relations',
      items: [
        { label: 'Circle', tex: 'A=\\pi r^{2}\\;\\Rightarrow\\;\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}' },
        { label: 'Sphere', tex: 'V=\\frac{4}{3}\\pi r^{3}\\;\\Rightarrow\\;\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}' },
        { label: 'Cube / square', tex: 'V=s^{3}\\Rightarrow \\frac{dV}{dt}=3s^{2}\\frac{ds}{dt},\\quad A=s^{2}\\Rightarrow\\frac{dA}{dt}=2s\\frac{ds}{dt}' },
        { label: 'Right triangle (constant hypotenuse)', tex: 'x^{2}+y^{2}=c^{2}\\;\\Rightarrow\\;x\\frac{dx}{dt}+y\\frac{dy}{dt}=0' },
        { label: 'Cone (similar triangles)', tex: '\\frac{r}{h}=\\frac{R}{H},\\quad V=\\frac{\\pi}{3}r^{2}h=\\frac{\\pi R^{2}}{3H^{2}}h^{3}' },
        { label: 'Cylinder', tex: 'V=\\pi r^{2}h' }
      ]
    },
    {
      title: 'Extrema, Rolle, Mean Value Theorem',
      items: [
        { label: 'Extreme Value Theorem', tex: 'f \\text{ continuous on } [a,b] \\;\\Rightarrow\\; \\text{absolute max and min exist}' },
        { label: 'Candidates for absolute extrema', tex: '\\text{critical points in } (a,b) \\;+\\; \\text{endpoints } a,\\,b' },
        { label: 'Rolle', tex: 'f(a)=f(b) \\;\\Rightarrow\\; \\exists\\,c\\in(a,b):\\; f\'(c)=0' },
        { label: 'Mean Value Theorem', tex: '\\exists\\,c\\in(a,b):\\; f\'(c)=\\frac{f(b)-f(a)}{b-a}' }
      ]
    },
    {
      title: 'Shape of a graph',
      items: [
        { label: 'Critical numbers', tex: 'f\'(c)=0 \\;\\text{or}\\; f\'(c)\\ \\text{does not exist}' },
        { label: 'Increasing / decreasing', tex: 'f\'>0 \\Rightarrow \\text{increasing},\\quad f\'<0 \\Rightarrow \\text{decreasing}' },
        { label: 'First derivative test', tex: 'f\' \\text{changes } + \\to - \\Rightarrow \\text{local max};\\quad -\\to+ \\Rightarrow \\text{local min}' },
        { label: 'Second derivative test', tex: 'f\'(c)=0,\\; f\'\'(c)>0 \\Rightarrow \\text{local min};\\quad f\'\'(c)<0 \\Rightarrow \\text{local max}' },
        { label: 'Concavity', tex: 'f\'\'>0 \\Rightarrow \\text{concave up},\\quad f\'\'<0 \\Rightarrow \\text{concave down}' },
        { label: 'Inflection point', tex: 'f\'\'(c)=0 \\;\\text{(or DNE) AND concavity changes}' }
      ]
    },
    {
      title: 'Optimization — the fast answers',
      items: [
        { label: 'Sum S, max product', tex: 'x=y=\\frac{S}{2},\\quad P_{\\max}=\\frac{S^{2}}{4}' },
        { label: 'Perimeter P, max rectangle', tex: '\\text{square with side } \\frac{P}{4}' },
        { label: 'Fence L with one side free', tex: 'x=\\frac{L}{2},\\; y=\\frac{L}{4},\\quad A_{\\max}=\\frac{L^{2}}{8}' },
        { label: 'Box from an s×s sheet', tex: 'V=x(s-2x)^{2},\\quad x_{\\max}=\\frac{s}{6},\\quad V_{\\max}=\\frac{2s^{3}}{27}' },
        { label: 'Closed can, fixed V', tex: 'h=2r,\\quad r=\\left(\\frac{V}{2\\pi}\\right)^{1/3}' },
        { label: 'Open-top box, fixed V', tex: 'S=x^{2}+\\frac{4V}{x},\\quad x^{3}=2V' }
      ]
    },
    {
      title: 'Antiderivatives',
      items: [
        { label: 'Power rule', tex: '\\int x^{n}\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad (n\\neq -1)' },
        { label: 'The special case', tex: '\\int \\frac{1}{x}\\,dx=\\ln|x|+C' },
        { label: 'Trig + exponential', tex: '\\int \\sin x\\,dx=-\\cos x+C,\\quad \\int \\cos x\\,dx=\\sin x+C,\\quad \\int e^{x}dx=e^{x}+C' },
        { label: 'Secant squared', tex: '\\int \\sec^{2}x\\,dx=\\tan x+C' },
        { label: 'Constants factor out', tex: '\\int k\\,f(x)\\,dx=k\\int f(x)\\,dx' },
        { label: 'Initial value problem', tex: 'f(x)=F(x)+C,\\quad C=f(x_{0})-F(x_{0})' },
        { label: 'Rewrite first', tex: '\\sqrt{x}=x^{1/2},\\quad \\frac{1}{x^{3}}=x^{-3},\\quad \\frac{x+1}{x}=1+\\frac{1}{x}' }
      ]
    },
    {
      title: "L'Hôpital and the limits worth memorizing",
      items: [
        { label: "L'Hôpital's rule", tex: '\\lim\\frac{f}{g}\\;\\left[\\frac{0}{0}\\text{ or }\\frac{\\infty}{\\infty}\\right]=\\lim\\frac{f\'}{g\'}' },
        { label: 'The classics as x → 0', tex: '\\frac{\\sin x}{x}\\to 1,\\quad \\frac{1-\\cos x}{x^{2}}\\to\\frac12,\\quad \\frac{e^{x}-1}{x}\\to 1,\\quad \\frac{\\ln(1+x)}{x}\\to 1' },
        { label: 'Growth order as x → ∞', tex: '\\ln x \\ll x^{p} \\ll e^{x}' },
        { label: 'Rewrites for odd forms', tex: '0\\cdot\\infty:\\; fg=\\frac{f}{1/g};\\qquad \\infty-\\infty:\\; \\text{common denominator or conjugate}' }
      ]
    }
  ];
})(window);
