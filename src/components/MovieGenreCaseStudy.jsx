import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { Button, Container, Section, StaggerItem, PhoneFrame } from "./ui";
import {
  Block,
  CaseStudyEnd,
  CaseStudyTop,
  CodeFigure,
  Moment,
  ScreensBand,
  Trace,
} from "./CaseStudy";
import { movieGenreScreens } from "../data/screenshots";
import usePageMeta from "../hooks/usePageMeta";
import "../styles/casestudy.css";

// Every fact on this page comes from the public repository below: the
// training code and its saved results (training/results/), the Flutter app,
// both test suites, the README and STUDY.md. Scores are the held-out test
// figures in training/results/metrics.json; the timings and checks marked as
// one-off in STUDY.md are quoted as such.
const REPO = "https://github.com/ZriffDnny/movie-genre-predictor";
const LIVE = "https://zriffdnny.github.io/movie-genre-predictor/";

// The two README screenshots, from the release build on an Android emulator
// in airplane mode. Neither shows anything personal: an example plot written
// for the app, and the About screen's test scores.
const [prediction, about] = movieGenreScreens;
const screens = [
  {
    src: prediction,
    alt: "Prediction screen: a plot about a gunslinger and a cattle baron, predicted Western at 100% and Action at 86%, each with the words that pointed to it",
    caption: "Predict",
  },
  {
    src: about,
    alt: "About the model screen: the test score for each of the 15 genres beside the score for tagging every movie with it, then what the model cannot do",
    caption: "About the model",
  },
];

// The band's frames render 220px wide on desktop and 138px under 880px
// (casestudy.css), so a 2x phone can still take the 300w file.
const SCREEN_SIZES = "(max-width: 880px) 138px, 220px";

// training/train.py from corpus to model.json, in order.
const pipeline = [
  {
    title: "Map the labels",
    chip: "Data",
    text:
      "The CMU Movie Summary Corpus pairs 42,306 Wikipedia plot summaries " +
      "with 363 Freebase genre labels. A hand-written map folds them into 15 " +
      "story genres, and a movie that maps to none is dropped rather than " +
      "read as having no genre. Exact duplicate plots are removed, leaving " +
      "38,397 movies.",
  },
  {
    title: "Split three ways",
    chip: "Data",
    text:
      "A fixed seed cuts 70/15/15: 26,877 plots to learn from, 5,760 to " +
      "choose settings on, and 5,760 held back for one final score.",
  },
  {
    title: "Turn text into numbers",
    chip: "Features",
    text: (
      <>
        The <Link to="#tokenizer">shared tokenizer</Link>, then TF-IDF over
        the 20,000 most frequent words, fitted on the training plots only so
        nothing about the test set leaks into the features.
      </>
    ),
  },
  {
    title: "One model per genre",
    chip: "Model",
    text:
      "A movie can be several genres at once, so each genre gets its own " +
      "logistic regression, weighted so a rare genre like Western is not " +
      "learned as always no.",
  },
  {
    title: "Tune each threshold",
    chip: "Model",
    text:
      "Each genre's cut-off is picked on the validation plots, from 0.39 for " +
      "Drama, half of all movies, to 0.72 for War.",
  },
  {
    title: "Check, then export",
    chip: "Export",
    text: (
      <>
        The vocabulary, weights and thresholds go to a 3.5 MB model.json, which
        replaces the app&apos;s copy only after the{" "}
        <Link to="#parity">parity check</Link> passes.
      </>
    ),
  },
];

// training/tokenizer.py and app/lib/src/tokenizer.dart as written, both
// rewrapped so no line passes 37 characters and the excerpt does not wrap at
// 390px.
const tokenizers = String.raw`# Python
_TOKEN = re.compile(r"[A-Za-z]{2,}")

def tokenize(text: str) -> list[str]:
    return [match.lower() for match
            in _TOKEN.findall(text)]

// Dart
final _token =
    RegExp(r'[A-Za-z]{2,}');

List<String> tokenize(
  String text,
) => [
  for (final match
      in _token.allMatches(text))
    match[0]!.toLowerCase(),
];`;

function MovieGenreCaseStudy() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta.movieGenre"),
    description: t("meta.movieGenreDesc"),
  });

  return (
    <div className="cs-page" lang="en">
      {/* 1. Top bar */}
      <CaseStudyTop />

      {/* 2. Hero */}
      <Section flushTop>
        <Container narrow>
          <header className="cs-hero">
            <span className="eyebrow cs-rise">Case study · Personal project</span>
            <h1 className="display cs-rise">Movie Genre Predictor</h1>
            <p className="lead cs-rise">
              Paste a movie&apos;s plot and get its likely genres, each with
              the words that pointed to it. The model is trained in Python and
              runs in plain Dart inside a Flutter app, so it predicts offline
              on a phone, or in a browser without the text being sent
              anywhere.
            </p>
            <dl className="meta-list cs-meta cs-rise">
              <div>
                <dt>Role</dt>
                <dd>Data, model, app and tests</dd>
              </div>
              <div>
                <dt>Built</dt>
                <dd>October 2026</dd>
              </div>
              <div className="cs-meta__span">
                <dt>Stack</dt>
                <dd>
                  Python, scikit-learn, pytest, Flutter, Dart, GitHub Actions,
                  GitHub Pages
                </dd>
              </div>
              <div className="cs-meta__span">
                <dt>Code</dt>
                <dd>
                  <a href={REPO} target="_blank" rel="noopener noreferrer">
                    github.com/ZriffDnny/movie-genre-predictor
                  </a>
                </dd>
              </div>
            </dl>
            {/* The live demo sits where /mytax puts its store buttons. */}
            <div className="cs-stores cs-rise">
              <Button href={LIVE} variant="soft" icon={<FiExternalLink />} iconPosition="start">
                Try it in your browser
              </Button>
            </div>
            <p className="text-3 small cs-caption cs-rise">
              Written from the public repository: the training code and its
              saved results, the Flutter app, both test suites and the study
              guide.
            </p>
          </header>
        </Container>
      </Section>

      {/* 3. Screens band */}
      <Section tone="alt" hairline tight>
        <Container>
          <ScreensBand label="Movie Genre Predictor app screenshots">
            {screens.map((screen) => (
              <StaggerItem key={screen.src} as="figure" className="cs-screens__item">
                <PhoneFrame src={screen.src} alt={screen.alt} sizes={SCREEN_SIZES} />
                <figcaption className="mono cs-art__caption cs-screens__caption">
                  {screen.caption}
                </figcaption>
              </StaggerItem>
            ))}
          </ScreensBand>
        </Container>
      </Section>

      {/* 4. Headline moment */}
      <Moment label="Held to the same answers by tests on both sides">
        <span>Trained in Python.</span> <span>Run in Dart.</span>
      </Moment>

      {/* 5. Body */}
      <Section hairline>
        <Container narrow>
          <div className="cs-blocks">
            <Block index="01" title="The idea">
              <div className="prose">
                <p>
                  I built it in October 2026, returning to the topic of my 2024
                  bootcamp capstone. The goal was an app that runs the model
                  itself, on a phone or in a browser, with no server.
                </p>
                <p>
                  Running on the device means it works offline, answers
                  instantly, costs nothing to host and never sees anyone&apos;s
                  text. The price is that the model has to be simple enough to
                  re-implement by hand in another language. TF-IDF with
                  logistic regression is: prediction is a dot product, about a
                  hundred lines of Dart, with no ML runtime.
                </p>
              </div>
            </Block>

            <Block index="02" title="From corpus to model.json">
              <Trace steps={pipeline} />
            </Block>

            <Block index="03" title="A tokenizer both languages agree on" id="tokenizer">
              <div className="prose">
                <p>
                  If Python and Dart split a sentence differently, the phone
                  looks up different words than the model learned, and its
                  answers drift from the measured scores with no error to
                  show for it. Unicode is where they differ:
                </p>
              </div>
              <ul className="cs-list text-2">
                <li>
                  Python lowercases the Kelvin sign to an ASCII k, and a
                  capital I with a dot above to two characters.
                </li>
                <li>
                  <code>\w</code> matches different characters in each
                  language&apos;s regular expressions.
                </li>
                <li>Dart counts strings in UTF-16 units, so an emoji is two.</li>
              </ul>
              <div className="prose">
                <p>
                  So a token is a run of two or more ASCII letters, lowercased,
                  which behaves the same everywhere. The cost is that accented
                  words split, so caf&eacute; becomes caf. Nineteen tricky
                  inputs in one shared file, from emoji to full-width letters,
                  are checked by both test suites.
                </p>
              </div>
              <CodeFigure caption="tokenize() in training/tokenizer.py and app/lib/src/tokenizer.dart (rewrapped)">
                {tokenizers}
              </CodeFigure>
            </Block>

            <Block index="04" title="Same answers in Python and Dart" id="parity">
              <div className="prose">
                <p>
                  The model is trained in one language and runs in another, so
                  agreement is checked at three levels:
                </p>
              </div>
              <ul className="cs-list text-2">
                <li>
                  <strong>The tokenizer.</strong> pytest and flutter test run
                  the same shared cases.
                </li>
                <li>
                  <strong>The export.</strong> A plain Python copy of the
                  app&apos;s maths, with no NumPy or scikit-learn, reads the new
                  model.json and predicts all 5,760 test plots. The largest
                  probability gap from scikit-learn is 4.1e-08, and 0 of the
                  86,400 yes or no decisions differ. Past a gap of 1e-6 the
                  export stops and the app&apos;s model stays as it was.
                </li>
                <li>
                  <strong>The app.</strong> A Dart test runs 48 texts, 42 test
                  plots chosen so every genre is predicted at least once and 6
                  edge cases. Every token, decision and top word must match,
                  and every probability must be within 1e-6 of scikit-learn.
                </li>
              </ul>
              <div className="prose">
                <p>
                  A test that cannot fail proves nothing, so I planted a bug:
                  dropping the log from the word counts in Dart failed the
                  parity test at once, 0.928 against Python&apos;s 0.959. The
                  same 48 cases also passed once on the web build, where Dart
                  is compiled to JavaScript.
                </p>
              </div>
            </Block>

            <Block index="05" title="Words that explain each genre">
              <div className="prose">
                <p>
                  The model is linear, so a genre&apos;s score is its
                  intercept plus one term per word. The words the app shows
                  under a genre are the largest of those terms: an exact
                  breakdown of the score, not an approximation. Because each
                  plot&apos;s vector is scaled to length one, a word&apos;s
                  term still depends on the rest of the text.
                </p>
                <p>
                  That breakdown exposed an edge case. With no known words,
                  every score is just its intercept, and Drama&apos;s comes to
                  0.391, just over its 0.39 threshold, so the raw model calls
                  any unknown text a drama. The app shows no genres for text
                  it does not recognise, and warns when it knows fewer than
                  eight of the words. Widget tests pin both.
                </p>
              </div>
            </Block>

            <Block index="06" title="Offline on a phone, private in a browser">
              <ul className="cs-list text-2">
                <li>
                  <strong>No network permission.</strong> The Android release
                  build does not request internet access. On a Pixel 7
                  emulator in airplane mode it predicted the western example
                  as Western, Action and Adventure.
                </li>
                <li>
                  <strong>No frozen spinner.</strong> On a phone, the 3.5 MB
                  model is parsed on a background isolate, so the loading
                  screen keeps moving.
                </li>
                <li>
                  <strong>The same code on the web.</strong> GitHub Actions
                  runs the Flutter tests, compiles the app to JavaScript and
                  publishes it to GitHub Pages, which only hosts the files.
                  Pressing Predict sends nothing.
                </li>
                <li>
                  <strong>Private, but not offline.</strong> The page has to
                  download first, its Roboto font comes from Google, and a
                  character the loaded fonts cannot draw, such as an emoji,
                  fetches another font from there. Those requests name a font,
                  never the text, which is why the About page on the web says
                  &ldquo;your text is never sent anywhere&rdquo; rather than
                  &ldquo;no internet connection&rdquo;.
                </li>
              </ul>
            </Block>

            <Block index="07" title="How well it does">
              <div className="prose">
                <p>
                  Scored once on the 5,760 held-back movies, which played no
                  part in training or tuning:
                </p>
              </div>
              <ul className="cs-list text-2">
                <li>
                  <strong>Macro-F1 0.598</strong>, every genre weighted
                  equally, against 0.239 for tagging every movie with every
                  genre.
                </li>
                <li>
                  <strong>Micro-F1 0.643</strong>, against 0.407 for always
                  guessing Drama and Comedy, the two most common genres.
                </li>
                <li>
                  <strong>Plus or minus about 0.01.</strong> Resampling the
                  test set 1,000 times puts the 95% interval for micro-F1 at
                  0.636 to 0.649.
                </li>
                <li>
                  <strong>Tuning helped only a little.</strong> The
                  thresholds added about 0.01 macro-F1, and did slightly worse
                  than a plain 0.5 for five genres.
                </li>
              </ul>
            </Block>

            <Block index="08" title="What the model learned, and its limits">
              <div className="prose">
                <p>
                  A model learns whatever goes with the labels, whether or not
                  it is what you meant. Each genre&apos;s strongest words show
                  where:
                </p>
              </div>
              <ul className="cs-list text-2">
                <li>
                  <strong>Cartoon names point to Family,</strong> because
                  Looney Tunes and Woody Woodpecker shorts are tagged Family,
                  and &ldquo;stooges&rdquo; points to Comedy.
                </li>
                <li>
                  <strong>A city points to Musical.</strong> Bollywood films
                  are often tagged Musical, so &ldquo;mumbai&rdquo; nudges a
                  plot that way, and 115 of the 255 wrong Musical calls on the
                  test set are Indian films not labelled Bollywood.
                </li>
                <li>
                  <strong>Film series sit in both training and test,</strong>{" "}
                  so Family and Comedy score a little better than they would on
                  new films. A split that keeps each series in one set would
                  fix it.
                </li>
                <li>
                  <strong>The labels are incomplete and the data is from
                  2012,</strong> so some right answers count as wrong, and the
                  model reads words, not word order.
                </li>
              </ul>
              <div className="cs-block__cta">
                <a href={LIVE} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <FiExternalLink aria-hidden="true" /> Try it in your browser
                </a>
                <a href={REPO} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <FiGithub aria-hidden="true" /> View the code on GitHub
                </a>
              </div>
            </Block>
          </div>

          {/* 6. Contact, next case study and the way back */}
          <CaseStudyEnd current="/movie-genre-predictor" />
        </Container>
      </Section>
    </div>
  );
}

export default MovieGenreCaseStudy;
