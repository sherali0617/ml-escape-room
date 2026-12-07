# Topic cards

Pick the topic you named as your weakest one at the end of the revision. One topic is one room, and one room checks one fact.

| ID | Topic | Lesson |
| --- | --- | --- |
| T01 | ML or not, and which kind of learning | M1C1, M1C3 |
| T02 | Leakage: a feature that is not known at prediction time | M3C5 |
| T03 | Types and blanks: a number stored as text | M3C1 |
| T04 | Gradient descent and learning rate | M4C1 |
| T05 | Logistic regression: decision threshold | M4C2 |
| T06 | Decision tree: choosing a split | M4C3 |
| T07 | KNN: choosing k | M4C4 |
| T08 | Overfitting and validation | M4C5, M4C1, M4C3 |
| T09 | K-Means | M5C1 |
| T10 | DBSCAN: eps | M5C2 |
| T11 | PCA | M5C3 |
| T12 | Anomaly or entry error | M3C2, M5C5 |

## How to use a card

1. Let your agent build the room. Give it the card, your `AGENTS.md` and the room interface from `TEAM_CONTRACT.md`.
2. The key fact is yours to check. Open the lesson files named under "Verify in", find where the lesson says it, and write that place in `factSource`. Set `factChecked: true` only after that.
3. If the card, the lesson and the agent disagree, do not pick the version that sounds best. Show the three versions to your mentor.
4. Use invented data. Do not paste rows from the course CSV files.
5. Slide numbers come from the lesson scripts. Check the number in your copy of the deck before you write it down.
6. The mentor's example room uses T05 and shows only "raising the threshold gives fewer Yes". If you take T05, build a different puzzle.

---

## T01 · ML or not, and which kind of learning

**Lesson:** M1C1, M1C3

**ML idea:** First ask whether the task needs ML at all. If it does, ask whether the data comes with known answers.

**Room mechanic:** Six task cards and three bins: "A rule is enough", "ML with known answers", "ML without known answers". The player puts every card in a bin. All six correct gives the code. Use cases with one clear answer. Pairs that work well: top 10 by sales in the last 7 days (rule) against a personal feed built from each user's history (ML); a fixed fee per kilometre (formula) against delivery time predicted from route and weather (ML with known answers); customer groups with no segments defined in advance (ML without known answers).

**Key fact to verify:** Supervised learning trains on examples that come with the known answer (a label). Unsupervised learning has no answers given and looks for structure, for example groups. A task that a fixed rule or formula solves does not need ML.

**Verify in:** M1C1 Lesson Flow, sections 6 and 7 (scenario table); the M1C1 slides on supervised and unsupervised learning; M1C1 Student Notes; M1C3 "ML or Not? Case Cards" (`M1C3_ML_or_Not_Cases.docx`).

**Wrong idea to catch:** "Any task whose output is a number is regression." A class code such as 1, 2, 3 is still a category (M1C1 Lesson Flow, section 11). Also: "Recommendations are always unsupervised." The course says it depends on the data and the training.

**Keep it small:** Six cards, three bins. A "Move to…" button per card is enough. Skip cases that the course itself marks "depends" (for example "recommend products").

---

## T02 · Leakage: a feature that is not known at prediction time

**Lesson:** M3C5

**ML idea:** A model may only use what is known at the moment it predicts.

**Room mechanic:** A retention team wants to decide who to call. The player sees six columns of an invented customer table and ticks the ones the model may use before the call. Include a column that is recorded only after the customer leaves, such as a closing reason, and one that is clearly known in advance, such as contract type. The code appears when exactly the allowed columns are ticked.

**Key fact to verify:** A feature that is recorded only after the outcome is not available before the call, so it cannot be a model input. The course shows a second form of leakage: preparation steps such as the mean must be fitted on training rows only, so validation rows do not change them.

**Verify in:** M3C5 TheoryPractice slides, slide 11 ("Would we know this before the call?") and the slides after it; M3C5 Student Notes, section "Avoid leakage"; M3C5 Lesson Flow.

**Wrong idea to catch:** "Leakage only means that test rows ended up in the training set." The lesson also shows a column from the future and a scaler fitted with validation data.

**Keep it small:** Six columns, tick boxes, one check button. Choose one form of leakage; do not cover both.

---

## T03 · Types and blanks: a number stored as text

**Lesson:** M3C1 (the revision lab repeats it)

**ML idea:** A column can look numeric and still be text. A blank made of spaces is not counted as missing until the column is converted.

**Room mechanic:** A table of eight invented rows with a `TotalCharges` column stored as text. Step 1: the player clicks the row that breaks the conversion to a number. Step 2: the player chooses what that row becomes after the conversion. The code appears after both steps are right.

**Key fact to verify:** In the course Telco table, `TotalCharges` is read as text because 11 of 7,043 rows hold a blank string. `isnull()` reports 0 missing before the conversion. `pd.to_numeric(..., errors='coerce')` turns the blanks into 11 missing values and keeps all 7,043 rows. These customers have `tenure` 0. A missing value is not a payment of zero.

**Verify in:** M3C1 notebook `m3_c1_cleaning_lab.ipynb` (the cells that run `to_numeric` with `errors='coerce'` and print the rows that fail); the "seven problems" table in `lesson_level1_beginner_lite.ipynb` ("TotalCharges stored as text"); M3C1 Lesson Flow, the TotalCharges tasks.

**Wrong idea to catch:** "`isnull().sum()` is 0, so the column is clean." And: "Fill the blanks with 0."

**Keep it small:** Eight invented rows and one bad row. Do not load the real CSV in the browser.

---

## T04 · Gradient descent and learning rate

**Lesson:** M4C1

**ML idea:** Each update moves a weight against the slope of the error. The learning rate sets the size of the step.

**Room mechanic:** The course toy example: a prediction `b` starts at 40, the target is 60, the error is (b − 60)², and each update is `b = b − rate × 2 × (b − 60)`. The player picks a learning rate and runs 8 updates. Goal: finish within 5 of the target. The page draws the path of `b`, so a miss shows why. Rates 0.01, 0.1 and 1.1 give 42.98, 56.64 and −26.00 after 8 updates, so the rates the lesson used cover too slow, good and overshooting.

**Key fact to verify:** The step goes opposite to the gradient. A small learning rate moves slowly. A rate that is too large overshoots the target and the error grows. In the course example, 0.01 gives 42.98, 0.1 gives 56.64 and 1.1 gives −26.00 after 8 updates.

**Verify in:** M4C1 Level 0 notebook (`M4C1_Level0_Explained.ipynb`), sections B06 and B07; M4C1 slides, slide 11 and slide 11A (the three rates); M4C1 Lesson Flow, "Derivative and learning step".

**Wrong idea to catch:** "A larger learning rate always trains faster." Also: "A positive gradient means increase the weight." The lesson asks exactly this, and the answer is no.

**Keep it small:** One number `b`, one slider, 8 updates. No dataset. Work out the accepted range of rates yourself and test its edges, for example 0.5 and 1.0, before you fix it.

---

## T05 · Logistic regression: decision threshold

**Lesson:** M4C2

**ML idea:** The model outputs a probability. The threshold turns it into an alert, yes or no.

**Room mechanic:** Four to six invented customers with a risk score and a known outcome (left or stayed). The player moves the threshold to meet a condition, for example "alert every customer who leaves, with at most one false alert". Do not reuse the mentor's condition. The page shows the alerts, false alerts and missed leavers for the chosen threshold. The lesson's four-customer example: A 0.20 stayed, B 0.40 left, C 0.80 left, D 0.60 stayed. At 0.30 the alerts go to B, C and D; at 0.50 to C and D; at 0.70 to C only.

**Key fact to verify:** A customer gets an alert when the score is at or above the threshold. Changing the threshold does not retrain the model or change the scores. It only changes which customers are alerted. A lower threshold gives the same number of alerts or more, which usually finds more leavers and adds false alerts.

**Verify in:** M4C2 slides, slide 5 (cutoff 0.50) and slide 9 (cutoffs 0.30, 0.50, 0.70); `M4C2_Slide_Help.md`; M4C2 Lesson Flow, the threshold table; M4C2 Student Notes.

**Wrong idea to catch:** "Changing the threshold retrains the model." Also: "0.5 is always the right threshold." The lesson says to choose it by the cost of each error.

**Keep it small:** At most six customers and one slider. Count the alerts by hand for two thresholds before you trust the agent's page.

---

## T06 · Decision tree: choosing a split

**Lesson:** M4C3

**ML idea:** A good question splits customers into groups with less mixing of classes.

**Room mechanic:** Eight invented customers, four who left and four who stayed, and three candidate yes/no questions. The player picks the question with the lowest weighted Gini. The page shows the two groups each question makes. The code appears for the right pick.

**Key fact to verify:** Gini is 0 for a group of one class and 0.5 for an even mix of two classes. After a split, weight each group's Gini by its share of the customers; the best split has the lowest weighted Gini. Course check: a parent group [0, 0, 1, 1] has Gini 0.5. Splitting it into [0, 0] and [1, 1] gives weighted Gini 0.0. Splitting it into [0, 1] and [0, 1] leaves 0.5.

**Verify in:** M4C3 Lesson Flow, "Node and purity" with the small purity example; M4C3 slides on Gini (the video script calls this slide 5: "lower Gini means less mixing"); the plotted tree in the M4C3 Colab.

**Wrong idea to catch:** Averaging the two Gini values without weighting by group size. Also: "A leaf that holds only one class on train proves a good model." The lesson says to check it on validation.

**Keep it small:** Three questions and precomputed groups. Calculate each weighted Gini by hand and compare it with the page.

---

## T07 · KNN: choosing k

**Lesson:** M4C4

**ML idea:** KNN classifies a point by the votes of its k nearest training points.

**Room mechanic:** A 2D scatter of at most 12 labelled points and one new point. The player picks the class of the new point for a given k. Design the layout so that two values of k give different classes, for example k = 1 and k = 5. The player has to count votes for each k. The code appears when both answers are right.

**Key fact to verify:** The model takes the k nearest training examples and the majority label wins. Course examples: neighbours labelled 0, 1, 1 at k = 3 give class 1; three blue and two red neighbours at k = 5 give blue. Distance depends on the scale of the numbers, so numeric features are scaled, and the scaler is fitted on train only.

**Verify in:** M4C4 Student Notes ("KNN predicts from the majority label among nearby training examples"); M4C4 16-slide deck, slide 10 (the vote at k = 5); M4C4 Lesson Flow, "KNN and scale".

**Wrong idea to catch:** Measuring distance on raw columns with very different ranges, for example one metre against 100 centimetres. Also: "KNN trains fast, so it predicts fast." The lesson says the search for neighbours happens at predict time.

**Keep it small:** Two features and an odd k, so there are no ties. How KNN breaks a tie is not covered in the lesson. Leave it out, or ask your mentor.

---

## T08 · Overfitting and validation

**Lesson:** M4C5, with M4C1 and M4C3

**ML idea:** A more flexible model can fit train better and do worse on new rows. Choose by validation.

**Room mechanic:** A table of five model settings, for example tree depth 1 to 5, with train error and validation error. Invent numbers in which train error keeps falling while validation error falls and then rises. The player picks the setting to keep. The code appears for the lowest validation error. A variant: the simplest model has the lowest validation error, and the player must not be drawn to a complex one.

**Key fact to verify:** Choose the model by validation error, not train error. A much lower train error than validation error may suggest overfitting, but a gap alone is not proof, because the two groups can differ. More complex does not mean better, and a baseline can win. In logistic regression a smaller `C` means stronger regularization.

**Verify in:** M4C1 Level 0 notebook, section B08 (the train and validation error tables and the note on gaps); M4C1 slide 13 (too simple, useful shape, repeats details); M4C3 slide 6 ("When a tree memorizes examples"); M4C5 Student Notes, sections 3, 4 and 8.

**Wrong idea to catch:** "Pick the model with the lowest train error." Also: "Use the test set to choose." The test stays closed until the choice is made.

**Keep it small:** Five rows of numbers, no training in the browser. Note that M4C5 itself centres on regularization and tracking. The overfitting wording sits mostly in M4C1 and M4C3, so cite the file where you read it.

---

## T09 · K-Means

**Lesson:** M5C1

**ML idea:** Each point joins the nearest centre. Then each centre moves to the mean of its points.

**Room mechanic:** Four to six points and two centres on a grid. Step 1: the player assigns every point to its nearest centre. Step 2: the player types the new centre coordinates. The code appears when both steps are right. The course uses the points (0, 0), (0, 2), (8, 8), (8, 10) with centres (0, 0) and (8, 8); the new centres are (0, 1) and (8, 9). Use your own numbers and compute them by hand.

**Key fact to verify:** Assign each point to the nearest centre, then set each centre to the coordinate-wise mean of the points assigned to it. A centre does not have to be a row of the table.

**Verify in:** M5C1 Lesson Flow, "Centroid" and the four-point example; M5C1 slides, slide 7 (the centre is the mean of the assigned points); M5C1 Level 2 notebook (the manual iterations).

**Wrong idea to catch:** "The centroid is one of the data points." Also: moving the centre to the median, or to the farthest point.

**Keep it small:** One iteration, two centres, at most six points. Leave out choosing K.

---

## T10 · DBSCAN: eps

**Lesson:** M5C2

**ML idea:** DBSCAN grows groups through points that have enough close neighbours. Points that fit no group are noise.

**Room mechanic:** Five to ten points and one `eps` slider with `min_samples` fixed at 2. The page shows the number of groups and noise points. Goal: set `eps` so that there are exactly two groups and one noise point. The course example: points (0, 0), (0, 0.1), (5, 5), (5, 5.1), (10, 0), `eps` 0.3, `min_samples` 2 gives 2 groups and 1 noise point. A very small `eps` makes every point noise; a very large one joins everything. Find the working range for your own points by hand.

**Key fact to verify:** `eps` is the neighbourhood radius. `min_samples` counts the point itself. The label −1 means noise; it is not a group. In the course moons example `eps` 0.20 gives two groups and 0.35 gives one, because the larger circle connects the two arcs.

**Verify in:** M5C2 Lesson Flow, "Density and noise in DBSCAN"; M5C2 slides, slides 9 (core points and −1), 11 (`eps` 0.20 against 0.35) and 12 (a too small `eps` makes noise); the `eps` comparison table in the M5C2 notebook (step C08).

**Wrong idea to catch:** "−1 is a third group." Also: "DBSCAN needs the number of groups as input" and "a larger `eps` is always better".

**Keep it small:** One slider. At most ten points. No scikit-learn: the check is a distance count you can do by hand.

---

## T11 · PCA

**Lesson:** M5C3

**ML idea:** PCA finds the direction in which the data spreads the most.

**Room mechanic:** A stretched cloud of about twelve 2D points and a slider that turns a line through the centre. The page shows what share of the spread the line keeps. Goal: turn the line to the direction that keeps the most spread (PC1). The code appears when the angle is within a tolerance you choose.

**Key fact to verify:** PC1 points along the largest spread. PC2 is perpendicular to it and takes the next largest spread. PCA keeps spread; it does not look for the direction that separates groups or predicts a target. "90 percent of the variance" is not "90 percent accuracy". Units change the spread, so features are put on comparable scales first. Course check: the four points (0, 0), (1, 2), (2, 4), (3, 6) are on one line, so one component keeps all the spread (explained variance 1.0).

**Verify in:** M5C3 Lesson Flow, "Principal component" and "Explained variance"; M5C3 slides, slide 5 (PC1 and PC2 on a stretched cloud) and slide 6 (shares of spread); the four-point cell C04 in the M5C3 notebook.

**Wrong idea to catch:** "PC1 is the most important original column." Also: "PCA finds the direction that separates the clusters."

**Keep it small:** 2D only. Compute the true direction yourself and test it against a hand estimate.

---

## T12 · Anomaly or entry error

**Lesson:** M3C2, M5C5

**ML idea:** A rule or a model marks unusual rows for review. Whether a row is an error is decided by checking the field, the unit and the source.

**Room mechanic:** Six invented records. Each shows a field, a unit and a line of context. For each record the player chooses "Fix: impossible value", "Keep: unusual but possible" or "Check with the source". The code appears when all six match. Use records such as a negative tenure (impossible), a very large but possible bill (keep or check), a purchase that is unusual only in combination with other fields.

**Key fact to verify:** A flag is a prompt to check, not a verdict. The IQR rule on [10, 11, 12, 13, 14, 15, 16, 17, 100] gives Q1 = 12, Q3 = 16, bounds 6 and 22, so 100 is flagged. The lesson does not tell you to delete it. An impossible value such as negative tenure is an entry error. A model's low score is a priority for review, not proof of fraud.

**Verify in:** M3C2 Lesson Flow (V2, the block on unusual values and the IQR example); M3C1 notebook `lesson_level1_beginner_lite.ipynb`, the table where "tenure = −2 months" is an impossible value; M5C5 slides, slide 1 (a large purchase can stand out and still be legitimate); M5C5 Student Notes, activity 3; M5C5 Lesson Flow, "Score and contamination".

**Wrong idea to catch:** "An outlier is an error, so delete the row." Also: "An anomaly score proves fraud."

**Keep it small:** Six records and three answers. Give each record enough context to decide, since the answer has to follow from the text on screen.
