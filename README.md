# Identification of local couplings in two-dimensional gauge theory from spatial link records

**Shubhobrata Rudra**  
National Institute of Technology Rourkela

[Open the interactive figures](https://shubhobratarudra.github.io/NPB/)

On a ring with trivial initial holonomy, the expectation of a Wilson loop in $\mathrm{U}(1)$ gauge theory determines the total coupling. A redistribution of the coupling amongst the links leaves this expectation unaltered. The question is how far successive records of the spatial links determine the individual couplings.

Two admissible models with couplings $D$ and $D+d$ may give the same joint law of the records. The change $d$ is then hidden. The hidden width of $c\cdot D$ is the supremum of $|c\cdot d|$ over all such changes.

## The figures

| Figure | Calculation |
| --- | --- |
| [1. Spatial observations](https://shubhobratarudra.github.io/NPB/#spatial-records) | Each link retains its coupling on all three slices, whilst the gauge frames may drift. Selecting a link allows its coupling to vary. Dragging the ring rotates the figure. The switches affect only the drawing. |
| [2. Networks](https://shubhobratarudra.github.io/NPB/#networks) | The three curves compare the widths on a bridge, a ring and a tetrahedron at the same unmonitored flux. The [closed loops](https://shubhobratarudra.github.io/NPB/#closed-loops) give two decay exponents for $\mathrm{SU}(2)$, whose difference determines the coupling of the bridge. |
| [3. The ring](https://shubhobratarudra.github.io/NPB/#the-ring) | The widths of the total coupling and a balanced contrast depend on the observation times, the budget and the noise covariance. Two further calculations concern [the interchange of two couplings](https://shubhobratarudra.github.io/NPB/#swap) and [the width of an arc](https://shubhobratarudra.github.io/NPB/#arcs). |
| [4. Time slices](https://shubhobratarudra.github.io/NPB/#time-slices) | The region for the two spectral masses determines which [changes on a ring of six links](https://shubhobratarudra.github.io/NPB/#hidden-changes) remain hidden when the flux is unmonitored. The [width ratios](https://shubhobratarudra.github.io/NPB/#width-ratios) compare unknown and known noise covariance at the same record length. |

The six panels under **Original figures** retain the captions and equation numbers of the paper. The interactive plots use plane sections or projections so that the ordinates can be read directly. **Notation** gives the definitions. **Reset** restores the initial values for the current calculation.

## Numerical results

Semidefinite optimisation gives the width of the selected coupling at 25 flux amplitudes for each of the three networks. The curves join these points. Selecting an amplitude gives the three widths at that amplitude.

On a ring, Theorem 5.1 gives the widths of the total coupling and a balanced contrast. At zero unmonitored flux the records fix every coupling. If the link noise has covariance $yI$ with $y$ unknown, and the independent probe noise has known covariance, the total has the same width as for unknown covariance. Every contrast retains its width for known covariance.

The two-link calculation uses sharp slices, known noise covariance and $M=\Delta=1$. At $\rho=0.6$ and $b=0.25$, the limiting gap is approximately 0.106066. At this gap the coefficients of the common covariance are $h_+=0.377$ and $h_-=-0.051$ to three decimal places.

For an arc, the calculation groups the links according to whether they lie inside or outside the arc. The change sums to unity inside and to $-q$ outside. The two-dimensional block and the repeated eigenvalues within each group reduce the calculation to a convex minimisation over $0\leq q\leq1$. The CSV file gives a separate semidefinite calculation alongside each of the 78 results.

For three slices the test compares the decimal coordinates with the exact inequalities. When one coordinate equals seven, the other must vanish. For four and six slices and in the limit of long records, the curves trace the boundaries of the closures in 33 directions. The limiting calculation uses 1,200 quadrature points.

For a proposed change on six links, symmetric Jacobi rotations give the spectral masses. The numerical test remains inconclusive if the margin differs from zero by at most $10^{-9}$ in units of $\mu$. The calculation divides each sloping inequality by four before evaluating the margin. The exact inequalities decide membership at the boundary.

The axis and diagonal suprema correspond to Table 1, with additional values for seven and nine slices. Section 6 gives the diagonal supremum for even record lengths and its limit. Equal intervals along the horizontal axis of the ratio plot separate the listed record lengths, irrespective of the difference between them.

## Local use and verification

Open `index.html` from the extracted project in a browser with JavaScript enabled. The browser performs the calculations locally. The project includes the figures, fonts and numerical data, so no installation or network connection is necessary.

**Export** saves the figure in SVG or PNG format, the numerical data in CSV format and the selected values in JSON format. The printed copy includes the explanatory notes.

The formulae appear in `model.js`. The numerical routines accompanying the paper supplied the values in `reference.js`. The files `figures.js` and `app.js` contain the drawings and the controls, respectively. The schema in `tests/ring.schema.json` describes the JSON output for the sharp widths on the ring.

Run `node tests/verify.cjs` to check the formulae, boundary cases, spectra and arc widths. The tests use the Node.js standard library. The command `python3 build.py` produces a self-contained copy named `NPB.html`. GitHub Pages serves the project from the root of the repository.

The original panels use the WebP format. The local typefaces are WOFF2 subsets of Latin Modern Roman 12 by Bogusław Jackowski and Janusz M. Nowacki. The [GUST Font Licence](assets/FONT-LICENCE.txt) applies to these fonts.
