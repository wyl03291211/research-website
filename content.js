// All text and media live here. Fill src with a relative asset path. Empty paths show placeholders.
// Keep task and category IDs stable when changing their display names.
window.RESEARCH = {
  "project": {
    "name": "HiMoDex",
    "title": [
      "Many Senses, One World:",
      "Learning Hierarchical Multimodal World Representations for Bimanual Dexterous Manipulation"
    ],
    "authors": [
      [
        {
          "name": "Author 1",
          "affiliation": ""
        },
        {
          "name": "Author 2",
          "affiliation": ""
        },
        {
          "name": "Author 3",
          "affiliation": ""
        }
      ]
    ],
    "affiliations": "",
    "authorNote": "",
    "footer": "Anonymous submission",
    "hero": {
      "src": "assets/hero-overview-dark.png",
      "motion": "assets/hero-overview-motion.mp4",
      "poster": "",
      "type": "image",
      "alt": "Vision, fingertip tactile, force–torque and audio feed the multimodal world representation for the WAM policy, which produces bimanual actions and predicts future states during training."
    },
    "institutions": [],
    "links": {
      "paper": "",
      "arxiv": "",
      "code": ""
    }
  },
  "abstract": {
    "summary": "HiMoDex learns hierarchical multimodal world-state representations for bimanual dexterous manipulation.",
    "paragraphs": [
      "Bimanual dexterous manipulation relies on multimodal inputs that capture visual context and non-visual physical interaction cues for precise and coordinated control. To address the challenge of effectively integrating these modalities for policy learning, we propose HiMoDex, a two-stage framework centered on hierarchical multimodal world-state representations. In Stage 1, we pretrain a hierarchical representation network on the collected dataset of 1.19 million synchronized multimodal time steps. The network integrates visual context with tactile, force-torque, and audio cues into unified world-state embeddings. In Stage 2, we freeze the pretrained network and use its embeddings to condition a shared world-action transformer. The transformer jointly learns action generation and action-conditioned future-state prediction. Experiments across five real-world tasks show that HiMoDex achieves an average success rate of 78.7%, representing an absolute improvement of 32.0% over the strongest evaluated baseline. Extensive ablations validate the benefits of hierarchical representation learning and two-stage training. Failure-mode analyses further help explain performance differences across model variants. Code, data, and demos will be released at website."
    ],
    "figure": {
      "src": "assets/figure-1.png",
      "width": 1640,
      "height": 1660,
      "alt": "The bimanual robot with multi-view vision, fingertip tactile sensing, wrist force–torque sensing and audio, above a summary of the two training stages.",
      "title": "Fig. 1 · Bimanual dexterous system"
    }
  },
  "method": {
    "figure": {
      "src": "assets/figure-2.webp",
      "width": 3200,
      "height": 2500,
      "alt": "Two-stage HiMoDex training pipeline showing multimodal representation pretraining and a shared world-action transformer with action generation and future-state prediction heads.",
      "title": "Fig. 2 · HiMoDex training pipeline"
    }
  },
  "experiments": {
    "tasks": [
      {"id":"task-1","name":"Pack Conveyor Box"},
      {"id":"task-2","name":"Wipe Whiteboard"},
      {"id":"task-3","name":"Insert Plug"},
      {"id":"task-4","name":"Scrub Pan"},
      {"id":"task-5","name":"Tighten Screw¹"}
    ],
    // Each media stem identifies the MP4 and WebP poster under assets/demo/.
    "groups": [
      {
        "id": "himodex",
        "title": "HiMoDex · Successful Trials",
        "nav": "HiMoDex",
        "clips": [
          {"task":"task-1","media":"himodex-pack-conveyor-box-trial-1","caption":"Trial 1"},
          {"task":"task-1","media":"himodex-pack-conveyor-box","caption":"Trial 2"},
          {"task":"task-2","media":"himodex-wipe-whiteboard","caption":"Straight line"},
          {"task":"task-2","media":"himodex-wipe-whiteboard-robot-mark","caption":"Robot mark"},
          {"task":"task-3","media":"himodex-insert-plug-seven-trials","caption":"7 consecutive successful trials","featured":true},
          {"task":"task-4","media":"himodex-scrub-pan","caption":"Button view"},
          {"task":"task-4","media":"himodex-scrub-pan-wide","caption":"Wide view"},
          {"task":"task-5","media":"himodex-tighten-screw-wide","caption":"Side view"},
          {"task":"task-5","media":"himodex-tighten-screw","caption":"Close-up"}
        ]
      },
      {
        "id": "baselines",
        "title": "Baselines",
        "nav": "Baselines",
        "clips": [
          {"task":"task-1","media":"qwen3pi-pack-conveyor-box","caption":"Qwen3Pi"},
          {"task":"task-1","media":"jepa-wam-pack-conveyor-box","caption":"JEPA-WAM"},
          {"task":"task-2","media":"qwen3pi-wipe-whiteboard","caption":"Qwen3Pi"},
          {"task":"task-2","media":"jepa-wam-wipe-whiteboard","caption":"JEPA-WAM"},
          {"task":"task-3","media":"qwen3pi-insert-plug","caption":"Qwen3Pi"},
          {"task":"task-3","media":"jepa-wam-insert-plug","caption":"JEPA-WAM"},
          {"task":"task-5","media":"qwen3pi-tighten-screw","caption":"Qwen3Pi"},
          {"task":"task-5","media":"jepa-wam-tighten-screw","caption":"JEPA-WAM"},
          {"task":"task-4","media":"jepa-wam-scrub-pan","caption":"JEPA-WAM"}
        ]
      },
      {
        "id": "failures",
        "title": "Failure Cases",
        "nav": "Failures",
        "clips": [
          {"task":"task-1","media":"pack-failed-to-lift","caption":"Failed to lift the bear"},
          {"task":"task-1","media":"pack-slipped-after-lifting","caption":"Bear slipped after lifting"},
          {"task":"task-3","media":"insert-failed-to-grasp","caption":"Failed to grasp the plug"},
          {"task":"task-3","media":"insert-tilted","caption":"Plug tilted during insertion"},
          {"task":"task-5","media":"tighten-tool-knocked-over","caption":"Screwdriver knocked over during grasping"}
        ]
      },
      {
        "id": "generalization",
        "title": "Generalization",
        "nav": "Generalization",
        "clips": [
          {"task":"task-1","media":"pack-lighting","caption":"Lighting variation","alternate":{"task":"task-1","media":"pack-lighting-steady","caption":"Steady supplemental lighting"}},
          {"task":"task-1","media":"pack-texture","caption":"Object texture variation"},
          {"task":"task-1","media":"pack-conveyor-speed","caption":"3× conveyor speed"}
        ]
      }
    ]
  },

  "results": {
    "figure": {
      "src": "assets/figure-4.png",
      "width": 4800,
      "height": 1160,
      "alt": "Success rates for Qwen3Pi, JEPA-WAM and HiMoDex with vision-only or multimodal inputs, across five tasks and on average. Tighten Screw scores tool grasp and approach.",
      "title": "Quantitative results"
    }
  },
  "citation": "@unpublished{himodex,\n  title  = {Many Senses, One World: Learning Hierarchical Multimodal World Representations for Bimanual Dexterous Manipulation},\n  author = {Anonymous}\n}"
};
