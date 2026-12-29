"use strict";

// Load plugins
const autoprefixer = require("autoprefixer");
const browsersync = require("browser-sync").create();
const cleanCSS = require("gulp-clean-css");
const fs = require("fs");
const gulp = require("gulp");
const header = require("gulp-header");
const postcss = require("gulp-postcss");
const rename = require("gulp-rename");
const sass = require("gulp-sass")(require("sass"));
const uglify = require("gulp-uglify");

// Load package.json for banner
const pkg = require('./package.json');

// Set the banner content
const banner = ['/*!\n',
  ' * Start Bootstrap - <%= pkg.title %> v<%= pkg.version %> (<%= pkg.homepage %>)\n',
  ' * Copyright 2013-' + (new Date()).getFullYear(), ' <%= pkg.author %>\n',
  ' * Licensed under <%= pkg.license %> (https://github.com/BlackrockDigital/<%= pkg.name %>/blob/master/LICENSE)\n',
  ' */\n',
  '\n'
].join('');

// BrowserSync
function browserSync(done) {
  browsersync.init({
    server: {
      baseDir: "./"
    },
    port: 3000
  });
  done();
}

// BrowserSync reload
function browserSyncReload(done) {
  browsersync.reload();
  done();
}

// Clean vendor
function clean() {
  return fs.promises.rm("./vendor/", { recursive: true, force: true });
}

// Copy files as binary: gulp 5 decodes them as UTF-8 by default, which corrupts fonts
function copy(globs, dest) {
  return gulp.src(globs, { encoding: false }).pipe(gulp.dest(dest));
}

// Bring third party dependencies from node_modules into vendor directory
const modules = gulp.parallel(
  function bootstrap() {
    return copy('./node_modules/bootstrap/dist/**/*', './vendor/bootstrap');
  },
  function fontAwesome() {
    return copy('./node_modules/@fortawesome/**/*', './vendor');
  },
  function jqueryEasing() {
    return copy('./node_modules/jquery.easing/*.js', './vendor/jquery-easing');
  },
  function jquery() {
    return copy([
      './node_modules/jquery/dist/*',
      '!./node_modules/jquery/dist/core.js'
    ], './vendor/jquery');
  }
);

// CSS task
function css(done) {
  return gulp
    .src("./scss/**/*.scss")
    .pipe(sass({
      style: "expanded",
      loadPaths: ["./node_modules"],
    }).on("error", done)) // end the task on errors, or watch would stay stuck
    .pipe(postcss([autoprefixer({
      overrideBrowserslist: ['last 2 versions'],
      cascade: false
    })]))
    .pipe(header(banner, {
      pkg: pkg
    }))
    .pipe(gulp.dest("./css"))
    .pipe(rename({
      suffix: ".min"
    }))
    .pipe(cleanCSS())
    .pipe(gulp.dest("./css"))
    .pipe(browsersync.stream());
}

// JS task
function js(done) {
  return gulp
    .src([
      './js/*.js',
      '!./js/*.min.js',
      '!./js/contact_me.js',
      '!./js/jqBootstrapValidation.js'
    ]).on("error", done) // a failed uglify also errors its source stream
    .pipe(uglify({ module: false }).on("error", done))
    .pipe(header(banner, {
      pkg: pkg
    }))
    .pipe(rename({
      suffix: '.min'
    }))
    .pipe(gulp.dest('./js'))
    .pipe(browsersync.stream());
}

// Watch files
function watchFiles() {
  gulp.watch("./scss/**/*", css);
  gulp.watch(["./js/**/*", "!./js/**/*.min.js"], js);
  gulp.watch("./**/*.html", browserSyncReload);
}

// Define complex tasks
const vendor = gulp.series(clean, modules);
const build = gulp.series(vendor, gulp.parallel(css, js));
const watch = gulp.series(build, gulp.parallel(watchFiles, browserSync));

// Export tasks
exports.css = css;
exports.js = js;
exports.clean = clean;
exports.vendor = vendor;
exports.build = build;
exports.watch = watch;
exports.default = build;
