# Modern JavaScript: A Practical Guide, program listings

Programs from the book *Modern JavaScript: A Practical Guide* by N. Shivakumar and R. Govardhan Reddy (KSR Publications). Each file is named after its program number in the book, so `chapter-02/program_2_1_...` is Program 2.1.

## How to run

Install Node.js 22 or later, then run any program from its chapter folder:

```bash
node chapter-01/program_1_1_hello.js
```

Some programs depend on other files from the same chapter (modules in Chapters 12 and 13, the Express API in Chapter 16, the to-do app in Chapter 15). Copy the files of that chapter into one folder first, as the book describes, and run `npm install` where the chapter asks for packages. Programs that use random numbers, the current time or the network print different output on each run.

## Programs

| No. | Title | File | Book page |
|---|---|---|---|
| 1.1 | A first JavaScript program | [program_1_1_hello.js](chapter-01/program_1_1_hello.js) | 5 |
| 1.2 | A small but complete program | [program_1_2_first_program.js](chapter-01/program_1_2_first_program.js) | 6 |
| 1.3 | The building blocks of JavaScript syntax | [program_1_3_syntax_tour.js](chapter-01/program_1_3_syntax_tour.js) | 7 |
| 1.4 | A web page with a script that reacts to clicks | [program_1_4.html](chapter-01/program_1_4.html) | 8 |
| 1.5 | Loading page.html in a simulated browser | [program_1_5_run_page.js](chapter-01/program_1_5_run_page.js) | 9 |
| 1.6 | JavaScript outside the browser | [program_1_6_node_info.js](chapter-01/program_1_6_node_info.js) | 10 |
| 2.1 | let, const and the old var | [program_2_1_variables.js](chapter-02/program_2_1_variables.js) | 15 |
| 2.2 | The primitive types and typeof | [program_2_2_types.js](chapter-02/program_2_2_types.js) | 18 |
| 2.3 | Arithmetic, assignment, comparison and logical operators | [program_2_3_operators.js](chapter-02/program_2_3_operators.js) | 19 |
| 2.4 | Automatic type conversion and strict equality | [program_2_4_coercion.js](chapter-02/program_2_4_coercion.js) | 21 |
| 2.5 | Floating-point surprises and BigInt | [program_2_5_numbers_precision.js](chapter-02/program_2_5_numbers_precision.js) | 23 |
| 2.6 | A worked example combining types and operators | [program_2_6_fee_calculator.js](chapter-02/program_2_6_fee_calculator.js) | 25 |
| 3.1 | Choosing between actions with if, else if and else | [program_3_1_if_else.js](chapter-03/program_3_1_if_else.js) | 30 |
| 3.2 | Choosing among many fixed values | [program_3_2_switch_demo.js](chapter-03/program_3_2_switch_demo.js) | 31 |
| 3.3 | ?:, &&, | [program_3_3_short_circuit.js](chapter-03/program_3_3_short_circuit.js) | 33 |
| 3.4 | for, while and do...while | [program_3_4_loops.js](chapter-03/program_3_4_loops.js) | 35 |
| 3.5 | for...of, for...in, break and continue | [program_3_5_iterate.js](chapter-03/program_3_5_iterate.js) | 36 |
| 3.6 | Nested loops and a labelled break | [program_3_6_primes.js](chapter-03/program_3_6_primes.js) | 38 |
| 3.7 | A worked example with loops, switch and conditions | [program_3_7_atm.js](chapter-03/program_3_7_atm.js) | 39 |
| 3.8 | Guessing a number with a smart strategy (binary search) | [program_3_8_guess.js](chapter-03/program_3_8_guess.js) | 40 |
| 4.1 | Three ways to write a function | [program_4_1_define.js](chapter-04/program_4_1_define.js) | 46 |
| 4.2 | Rest parameters, spread arguments and option objects | [program_4_2_params.js](chapter-04/program_4_2_params.js) | 47 |
| 4.3 | Functions are values | [program_4_3_first_class.js](chapter-04/program_4_3_first_class.js) | 49 |
| 4.4 | Global, function and block scope; hoisting | [program_4_4_scope.js](chapter-04/program_4_4_scope.js) | 50 |
| 4.5 | Functions that remember their surroundings | [program_4_5_closures.js](chapter-04/program_4_5_closures.js) | 52 |
| 4.6 | Pure functions, side effects and composing functions | [program_4_6_pure.js](chapter-04/program_4_6_pure.js) | 54 |
| 4.7 | Functions that call themselves | [program_4_7_recursion.js](chapter-04/program_4_7_recursion.js) | 55 |
| 5.1 | Creating, reading and changing arrays | [program_5_1_basics.js](chapter-05/program_5_1_basics.js) | 62 |
| 5.2 | forEach, map, filter, reduce, find, some and every | [program_5_2_transform.js](chapter-05/program_5_2_transform.js) | 63 |
| 5.3 | Sorting numbers, strings and objects correctly | [program_5_3_sorting.js](chapter-05/program_5_3_sorting.js) | 65 |
| 5.4 | Destructuring and the spread operator | [program_5_4_destructure.js](chapter-05/program_5_4_destructure.js) | 67 |
| 5.5 | Chaining array methods on records | [program_5_5_pipeline.js](chapter-05/program_5_5_pipeline.js) | 68 |
| 5.6 | Building, flattening and converting arrays | [program_5_6_more.js](chapter-05/program_5_6_more.js) | 69 |
| 5.7 | Classic searching and sorting, written by hand | [program_5_7_search_sort.js](chapter-05/program_5_7_search_sort.js) | 71 |
| 5.8 | A worked example, analysing a class's marks | [program_5_8_marks_analysis.js](chapter-05/program_5_8_marks_analysis.js) | 72 |
| 6.1 | Creating and using objects | [program_6_1_objects.js](chapter-06/program_6_1_objects.js) | 77 |
| 6.2 | Looping over and transforming objects | [program_6_2_entries.js](chapter-06/program_6_2_entries.js) | 79 |
| 6.3 | Destructuring, spreading, references and freezing | [program_6_3_obj_copy.js](chapter-06/program_6_3_obj_copy.js) | 80 |
| 6.4 | Converting objects to and from JSON | [program_6_4_json_demo.js](chapter-06/program_6_4_json_demo.js) | 82 |
| 6.5 | Map and Set collections | [program_6_5_map_set.js](chapter-06/program_6_5_map_set.js) | 84 |
| 6.6 | A worked example with nested objects and arrays | [program_6_6_nested.js](chapter-06/program_6_6_nested.js) | 86 |
| 6.7 | Getters, setters and property descriptors | [program_6_7_accessors.js](chapter-06/program_6_7_accessors.js) | 88 |
| 7.1 | Everyday string methods | [program_7_1_strings.js](chapter-07/program_7_1_strings.js) | 93 |
| 7.2 | Template literals and tagged templates | [program_7_2_templates.js](chapter-07/program_7_2_templates.js) | 95 |
| 7.3 | Math, rounding, random numbers and formatting | [program_7_3_numbers.js](chapter-07/program_7_3_numbers.js) | 97 |
| 7.4 | Creating, reading, comparing and formatting dates | [program_7_4_dates.js](chapter-07/program_7_4_dates.js) | 99 |
| 7.5 | Finding, checking and replacing with regular expressions | [program_7_5_regex.js](chapter-07/program_7_5_regex.js) | 101 |
| 7.6 | A worked example, cleaning and checking a record | [program_7_6_registration.js](chapter-07/program_7_6_registration.js) | 103 |
| 8.1 | What "this" refers to | [program_8_1_this_demo.js](chapter-08/program_8_1_this_demo.js) | 108 |
| 8.2 | Objects inherit from prototypes | [program_8_2_prototypes.js](chapter-08/program_8_2_prototypes.js) | 110 |
| 8.3 | A class with fields, methods, getters, setters and statics | [program_8_3_classes.js](chapter-08/program_8_3_classes.js) | 112 |
| 8.4 | extends, super, overriding and polymorphism | [program_8_4_inheritance.js](chapter-08/program_8_4_inheritance.js) | 114 |
| 8.5 | Building behaviour from small parts | [program_8_5_composition.js](chapter-08/program_8_5_composition.js) | 116 |
| 8.6 | A worked example, a shopping cart built from classes | [program_8_6_cart.js](chapter-08/program_8_6_cart.js) | 117 |
| 9.1 | The iteration protocol behind for...of | [program_9_1_iterables.js](chapter-09/program_9_1_iterables.js) | 121 |
| 9.2 | Making your own object iterable | [program_9_2_custom_iterable.js](chapter-09/program_9_2_custom_iterable.js) | 123 |
| 9.3 | Functions that pause and resume with yield | [program_9_3_generators.js](chapter-09/program_9_3_generators.js) | 125 |
| 9.4 | Generators make iterables easy, with yield* for recursion | [program_9_4_tree.js](chapter-09/program_9_4_tree.js) | 127 |
| 9.5 | Unique keys and well-known symbols | [program_9_5_symbols.js](chapter-09/program_9_5_symbols.js) | 128 |
| 9.6 | Iterator helpers process items one at a time | [program_9_6_lazy.js](chapter-09/program_9_6_lazy.js) | 130 |
| 9.7 | A worked example, a tokenizer written as a generator | [program_9_7_tokens.js](chapter-09/program_9_7_tokens.js) | 131 |
| 9.8 | A generator as a state machine | [program_9_8_traffic.js](chapter-09/program_9_8_traffic.js) | 132 |
| 10.1 | The built-in kinds of error | [program_10_1_error_types.js](chapter-10/program_10_1_error_types.js) | 138 |
| 10.2 | try, catch, finally and rethrowing | [program_10_2_try_catch.js](chapter-10/program_10_2_try_catch.js) | 139 |
| 10.3 | Defining and handling your own error types | [program_10_3_custom_errors.js](chapter-10/program_10_3_custom_errors.js) | 141 |
| 10.4 | Guard clauses and assertions | [program_10_4_defensive.js](chapter-10/program_10_4_defensive.js) | 143 |
| 10.5 | More than console.log for debugging | [program_10_5_console_tools.js](chapter-10/program_10_5_console_tools.js) | 144 |
| 10.6 | A worked example, finding and fixing three bugs | [program_10_6_buggy.js](chapter-10/program_10_6_buggy.js) | 146 |
| 11.1 | Code that runs later does not block code that runs now | [program_11_1_timers.js](chapter-11/program_11_1_timers.js) | 152 |
| 11.2 | The order of synchronous code, microtasks and tasks | [program_11_2_event_loop.js](chapter-11/program_11_2_event_loop.js) | 154 |
| 11.3 | Asynchronous steps with callbacks, and "callback hell" | [program_11_3_callbacks.js](chapter-11/program_11_3_callbacks.js) | 155 |
| 11.4 | Creating, consuming and chaining promises | [program_11_4_promises.js](chapter-11/program_11_4_promises.js) | 156 |
| 11.5 | From callbacks to promises | [program_11_5_promisify.js](chapter-11/program_11_5_promisify.js) | 158 |
| 11.6 | Promise.all, allSettled, race and any | [program_11_6_combinators.js](chapter-11/program_11_6_combinators.js) | 159 |
| 11.7 | Event-based APIs with EventEmitter, and once() | [program_11_7_emitter.js](chapter-11/program_11_7_emitter.js) | 161 |
| 11.8 | A worked example, loading independent panels | [program_11_8_dashboard.js](chapter-11/program_11_8_dashboard.js) | 162 |
| 12.1 | async functions and await | [program_12_1_async_basics.js](chapter-12/program_12_1_async_basics.js) | 168 |
| 12.2 | Awaiting one after another versus all together | [program_12_2_seq_parallel.js](chapter-12/program_12_2_seq_parallel.js) | 169 |
| 12.3 | A tiny local REST API used by this chapter's programs | [program_12_3_api_server.js](chapter-12/program_12_3_api_server.js) | 172 |
| 12.4 | Reading data from a REST API with fetch | [program_12_4_fetch_get.js](chapter-12/program_12_4_fetch_get.js) | 173 |
| 12.5 | Sending JSON data with POST | [program_12_5_fetch_post.js](chapter-12/program_12_5_fetch_post.js) | 174 |
| 12.6 | Timeouts with AbortSignal, and retrying with backoff | [program_12_6_abort_retry.js](chapter-12/program_12_6_abort_retry.js) | 176 |
| 12.7 | A worked example, cancelling outdated requests | [program_12_7_live_search.js](chapter-12/program_12_7_live_search.js) | 177 |
| 13.1 | A module that exports functions and a constant | [program_13_1_grades.mjs](chapter-13/program_13_1_grades.mjs) | 184 |
| 13.2 | Importing from a module | [program_13_2_app.mjs](chapter-13/program_13_2_app.mjs) | 185 |
| 13.3 | A CommonJS module | [program_13_3_units.js](chapter-13/program_13_3_units.js) | 186 |
| 13.4 | Using a CommonJS module and built-in Node modules | [program_13_4_cjs_app.js](chapter-13/program_13_4_cjs_app.js) | 187 |
| 13.5 | A package.json file | [program_13_5.js](chapter-13/program_13_5.js) | 188 |
| 13.6 | Automated tests with Node's built-in test runner | [program_13_6_grades.test.mjs](chapter-13/program_13_6_grades.test.mjs) | 189 |
| 13.7 | One entry point that re-exports a package's modules | [program_13_7_index.mjs](chapter-13/program_13_7_index.mjs) | 191 |
| 13.8 | Importing everything through the entry point | [program_13_8_use_index.mjs](chapter-13/program_13_8_use_index.mjs) | 191 |
| 14.1 | Finding elements and reading or changing their content | [program_14_1_select.js](chapter-14/program_14_1_select.js) | 198 |
| 14.2 | Building page content from data | [program_14_2_create.js](chapter-14/program_14_2_create.js) | 200 |
| 14.3 | Listening for and responding to events | [program_14_3_events.js](chapter-14/program_14_3_events.js) | 202 |
| 14.4 | Propagation, delegation and default actions | [program_14_4_bubbling.js](chapter-14/program_14_4_bubbling.js) | 204 |
| 14.5 | Handling a form submission with validation | [program_14_5_forms.js](chapter-14/program_14_5_forms.js) | 206 |
| 14.6 | Changing appearance with classes, styles and variables | [program_14_6_styles.js](chapter-14/program_14_6_styles.js) | 208 |
| 15.1 | Saving data in the browser with localStorage | [program_15_1_storage.js](chapter-15/program_15_1_storage.js) | 214 |
| 15.2 | Running a handler only after the user pauses | [program_15_2_debounce.js](chapter-15/program_15_2_debounce.js) | 215 |
| 15.3 | Loading, error and success states in the UI | [program_15_3_fetch_render.js](chapter-15/program_15_3_fetch_render.js) | 217 |
| 15.4 | The page of the to-do application | [program_15_4.html](chapter-15/program_15_4.html) | 219 |
| 15.5 | Styles for the to-do application | [program_15_5_todo.js](chapter-15/program_15_5_todo.js) | 220 |
| 15.6 | A complete to-do application: state, render and events | [program_15_6_todo-app.js](chapter-15/program_15_6_todo-app.js) | 220 |
| 15.7 | Using the to-do application in a simulated browser | [program_15_7_run_todo.js](chapter-15/program_15_7_run_todo.js) | 222 |
| 16.1 | Reading and writing files with node:fs/promises | [program_16_1_files.js](chapter-16/program_16_1_files.js) | 230 |
| 16.2 | A web server with Node's built-in http module | [program_16_2_http_server.js](chapter-16/program_16_2_http_server.js) | 231 |
| 16.3 | A REST API with Express: CRUD, validation and errors | [program_16_3_express_api.js](chapter-16/program_16_3_express_api.js) | 233 |
| 16.4 | Calling the Express API as a client would | [program_16_4_try_api.js](chapter-16/program_16_4_try_api.js) | 235 |
| 16.5 | Case study 1: a command-line result report from CSV | [program_16_5_case_report.js](chapter-16/program_16_5_case_report.js) | 237 |
| 16.6 | Case study 2: a URL shortener service | [program_16_6_case_shortener.js](chapter-16/program_16_6_case_shortener.js) | 239 |
| 16.7 | Case study 3: finding clashes in a timetable | [program_16_7_case_timetable.js](chapter-16/program_16_7_case_timetable.js) | 241 |
