#!/usr/bin/env bb
;; scripts/verify-schema-optimization.bb
;;
;; Portable Babashka verification runner for Track 1 (KOTOBA-984 /
;; ADR-2609060000 / ADR-2610101200 / ADR-0050):
;;   - src/kotobase/adl_signalling.cljk
;;   - src/kotobase/selective_index.cljk
;;   - src/kotobase/commit_evolution.cljk
;;   - test/kotobase/schema_optimization_test.cljk
;;
;; Usage:
;;   bb scripts/verify-schema-optimization.bb

(require '[clojure.java.io :as io]
         '[clojure.test :as t])

(def repo-root
  (let [script-file (io/file *file*)
        parent (some-> script-file .getCanonicalFile .getParentFile .getParentFile)]
    (if (and parent (.exists (io/file parent "src/kotobase/adl_signalling.cljk")))
      (.getPath parent)
      (System/getProperty "user.dir"))))

(def files-to-load
  ["src/kotobase/adl_signalling.cljk"
   "src/kotobase/selective_index.cljk"
   "src/kotobase/commit_evolution.cljk"
   "test/kotobase/schema_optimization_test.cljk"])

(println "Loading Kotobase Track 1 schema optimization modules from:" repo-root)
(doseq [rel files-to-load]
  (let [f (io/file repo-root rel)]
    (when-not (.exists f)
      (binding [*out* *err*]
        (println "ERROR: missing file:" (.getPath f)))
      (System/exit 2))
    (load-file (.getPath f))))

(let [summary (t/run-tests 'kotobase.schema-optimization-test)]
  (println "\nVerification summary:" summary)
  (when-not (t/successful? summary)
    (System/exit 1)))
