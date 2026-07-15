/**
 * Unit tests for js/script.js
 *
 * The site ships as plain browser JS with no build step; script.js exposes its
 * init functions via a CommonJS guard purely so they can be exercised here.
 */

const { initTerminal, initAccordion, initScrollReveal } = require('../js/script.js');

afterEach(() => {
  document.body.innerHTML = '';
  jest.restoreAllMocks();
});

/* ------------------------------------------------------------------ */
/* initAccordion                                                       */
/* ------------------------------------------------------------------ */
describe('initAccordion', () => {
  function setupAccordion() {
    document.body.innerHTML = `
      <div class="dive-item"><button class="dive-head">A</button></div>
      <div class="dive-item"><button class="dive-head">B</button></div>
      <div class="dive-item"><button class="dive-head">C</button></div>
    `;
    return Array.from(document.querySelectorAll('.dive-item'));
  }

  test('opens the first item by default', () => {
    const items = setupAccordion();
    initAccordion();
    expect(items[0].classList.contains('open')).toBe(true);
    expect(items[1].classList.contains('open')).toBe(false);
    expect(items[2].classList.contains('open')).toBe(false);
  });

  test('clicking a closed head opens it and closes the others', () => {
    const items = setupAccordion();
    initAccordion();

    items[2].querySelector('.dive-head').click();

    expect(items[0].classList.contains('open')).toBe(false);
    expect(items[1].classList.contains('open')).toBe(false);
    expect(items[2].classList.contains('open')).toBe(true);
  });

  test('clicking an already-open head collapses it (no item stays open)', () => {
    const items = setupAccordion();
    initAccordion(); // item[0] open by default

    items[0].querySelector('.dive-head').click();

    expect(document.querySelectorAll('.dive-item.open')).toHaveLength(0);
  });

  test('is a no-op when there are no accordion heads', () => {
    document.body.innerHTML = '<div>nothing here</div>';
    expect(() => initAccordion()).not.toThrow();
    expect(document.querySelectorAll('.open')).toHaveLength(0);
  });
});

/* ------------------------------------------------------------------ */
/* initScrollReveal                                                    */
/* ------------------------------------------------------------------ */
describe('initScrollReveal', () => {
  let observed;
  let unobserved;
  let capturedCallback;
  let capturedOptions;

  beforeEach(() => {
    observed = [];
    unobserved = [];
    capturedCallback = null;
    capturedOptions = null;

    global.IntersectionObserver = class {
      constructor(cb, options) {
        capturedCallback = cb;
        capturedOptions = options;
        this.observe = (el) => observed.push(el);
        this.unobserve = (el) => unobserved.push(el);
      }
    };
  });

  afterEach(() => {
    delete global.IntersectionObserver;
  });

  test('observes every element with the reveal class', () => {
    document.body.innerHTML = `
      <div class="reveal" id="r1"></div>
      <div class="reveal" id="r2"></div>
      <div class="not-reveal" id="x"></div>
    `;
    initScrollReveal();

    expect(observed).toHaveLength(2);
    expect(observed.map((el) => el.id)).toEqual(['r1', 'r2']);
    expect(capturedOptions).toEqual({ threshold: 0.12 });
  });

  test('reveals an element (adds "in" and unobserves) when it intersects', () => {
    document.body.innerHTML = '<div class="reveal" id="r1"></div>';
    initScrollReveal();

    const el = document.getElementById('r1');
    capturedCallback([{ isIntersecting: true, target: el }]);

    expect(el.classList.contains('in')).toBe(true);
    expect(unobserved).toContain(el);
  });

  test('does not reveal an element that is not intersecting', () => {
    document.body.innerHTML = '<div class="reveal" id="r1"></div>';
    initScrollReveal();

    const el = document.getElementById('r1');
    capturedCallback([{ isIntersecting: false, target: el }]);

    expect(el.classList.contains('in')).toBe(false);
    expect(unobserved).toHaveLength(0);
  });

  test('is a no-op (creates no observer) when there is nothing to reveal', () => {
    document.body.innerHTML = '<div>nothing</div>';
    initScrollReveal();
    expect(capturedCallback).toBeNull();
  });
});

/* ------------------------------------------------------------------ */
/* initTerminal                                                        */
/* ------------------------------------------------------------------ */
describe('initTerminal', () => {
  test('is a no-op when the terminal elements are missing', () => {
    document.body.innerHTML = '<div id="typed"></div>'; // response missing
    expect(() => initTerminal()).not.toThrow();
    expect(document.getElementById('typed').textContent).toBe('');
  });

  describe('with fake timers', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      document.body.innerHTML = `
        <span id="typed"></span>
        <span id="response"></span>
      `;
    });

    afterEach(() => {
      jest.clearAllTimers();
      jest.useRealTimers();
    });

    test('types the first prompt into the typed element', async () => {
      initTerminal();
      const typed = document.getElementById('typed');

      // Type a handful of characters (34ms each).
      await jest.advanceTimersByTimeAsync(34 * 5);

      expect(typed.textContent.length).toBeGreaterThan(0);
      expect('Which book should I start with?'.startsWith(typed.textContent)).toBe(true);
    });

    test('shows the first answer after the question finishes typing', async () => {
      initTerminal();
      const typed = document.getElementById('typed');
      const response = document.getElementById('response');

      // 31 chars * 34ms typing + 500ms pause before the answer appears.
      await jest.advanceTimersByTimeAsync(31 * 34 + 500 + 50);

      expect(typed.textContent).toBe('Which book should I start with?');
      expect(response.textContent).toBe("Depends who's asking —");
    });

    test('clears the answer and erases the question after the pause', async () => {
      initTerminal();
      const typed = document.getElementById('typed');
      const response = document.getElementById('response');

      // type (1054) + 500 pause + 1800 answer display -> answer cleared,
      // then the question erases at 16ms/char.
      await jest.advanceTimersByTimeAsync(31 * 34 + 500 + 1800 + 16 * 40);

      expect(response.textContent).toBe('');
      expect(typed.textContent).toBe('');
    });
  });
});
