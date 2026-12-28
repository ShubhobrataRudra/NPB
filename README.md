# Identification of local couplings in two-dimensional gauge theory from spatial link records

**Shubhobrata Rudra**  
National Institute of Technology Rourkela

## Interactive figures

Open [index.html](index.html) in a recent browser with JavaScript enabled. All calculations take place in the browser. The figures, fonts and numerical data are local. The app requires no installation or network connection.

| Figure | Observations and calculations |
| --- | --- |
| 1 | Select one of the six links and vary its coupling. The same coupling applies on all three slices. Drag the ring to rotate it. The three switches control the visibility of the site frames, external field and probe. |
| 2 | Compare a bridge, a link of a ring and a link of a tetrahedron at the same unmonitored flux. The closed-loop calculation gives the two decay exponents for SU(2). |
| 3 | Vary the ring size, contrast, budget, noise covariance and observation times. Test a swap on two links or compare the width of an arc with its continuum limit. |
| 4 | Compare the spectral regions, test a change on six links and examine the ratios of the unknown-noise and known-noise widths. |

**Original figures** displays the six panels of the paper. The interactive plots use plane sections or projections so that the ordinates can be read directly. The equation numbers in the original captions refer to the paper. **Notation** defines the symbols. **Reset** restores the current view. **Export** saves the plotted figure as SVG or PNG, the numerical data as CSV or the selected values as JSON. The print command includes the explanatory text.

## Calculation

A change is hidden if two admissible models with couplings $D$ and $D+d$ give the same joint law of the records. The hidden width is the supremum of the absolute change in the functional under consideration.

- The network curves join the results of semidefinite optimisation at 25 flux amplitudes for each network. The selector visits these amplitudes.
- On the ring, the total and the balanced contrast follow Theorem 5.1. At zero unmonitored flux, the monitored-link condition fixes every coupling. The option for one unknown strength assumes independent probe noise of known covariance and link noise with covariance $yI$.
- For the two-link swap the budget and the slice separation are unity and the slices are sharp. The covariance entries refer to the limiting gap. At $\rho=0.6$ and $b=0.25$, the limiting gap is approximately 0.106066 and the two entries are 0.377 and −0.051 to three decimal places.
- The arc calculation uses the two groups of links inside and outside the arc. The change sums to unity inside and to $-q$ outside. The two-dimensional block and the repeated eigenvalues on the two groups give a convex minimisation over $0\le q\le1$. Each of the 78 results can be compared with a separate semidefinite calculation in the CSV file.
- The three-slice test compares the decimal coordinates with the exact inequalities, including the exclusions when one coordinate equals seven. The boundaries for four and six slices and for long records represent closures sampled in 33 directions. The long-record calculation uses 1,200 quadrature points.
- For a proposed change on six links, the app obtains the spectral masses by symmetric Jacobi rotations. It flags a numerical margin within $10^{-9}$ of zero. The margin is measured in units of $\mu$, with each sloping inequality divided by four. A boundary verdict requires the exact inequalities.
- The axis and diagonal suprema use the values underlying Table 1, with the additional record lengths seven and nine. The even diagonal entries and their limit follow the formulae in Section 6. The horizontal spacing of the entries in the ratio plot is categorical.

## Files and checks

The model is in `model.js`. The tabulated values in `reference.js` were calculated with the numerical routines accompanying the paper. The drawings and the controls are in `figures.js` and `app.js`. The ring export has the schema `tests/ring.schema.json`.

Run `node tests/verify.cjs` to check the formulae, boundary cases, spectra and arc widths. The tests use the Node.js standard library. Run `python3 build.py` to produce a self-contained copy named `NPB.html`. The source tree can also be served directly at the root of a GitHub Pages project.

The original figures are reproduced as WebP images. The local typefaces are WOFF2 subsets of Latin Modern Roman 12 by Bogusław Jackowski and Janusz M. Nowacki. See [the GUST Font Licence](assets/FONT-LICENCE.txt).
