// Generado por scripts/generar-catalogo.mjs. No editar a mano.
import type { ComponentType } from "react";
import { Basic3DScene, BASIC_3D_SCENE_DURATION } from "./demos/camera/basic-3d-scene/Basic3DScene";
import { CrashImpactReal, CRASHIMPACT_DUR } from "./demos/camera/crash-zoom-punch/CrashImpactReal";
import { CrashZoomReal, CRASHZOOM_DUR } from "./demos/camera/crash-zoom-punch/CrashZoomReal";
import { CursorFlyover, CURSOR_FLYOVER_DURATION } from "./demos/camera/cursor-flyover/CursorFlyover";
import { MultiplaneReal, MULTIPLANE_DUR } from "./demos/camera/depth-layer-moves/MultiplaneReal";
import { GrazeFaceTour, GRAZE_FACE_TOUR_DURATION } from "./demos/camera/graze-face-tour/GrazeFaceTour";
import { OverheadTabletopDrop, OVERHEAD_TABLETOP_DROP_DURATION } from "./demos/camera/overhead-camera-moves/OverheadTabletopDrop";
import { TiltReveal, TILT_REVEAL_DURATION } from "./demos/camera/overhead-camera-moves/TiltReveal";
import { DroneDiveLanding, DRONE_DIVE_LANDING_DURATION } from "./demos/camera/space-camera-moves/DroneDiveLanding";
import { ExplodedView, EXPLODED_VIEW_DURATION } from "./demos/camera/space-camera-moves/ExplodedView";
import { SteepTiltGlide, STEEP_TILT_GLIDE_DURATION } from "./demos/camera/steep-tilt-glide/SteepTiltGlide";
import { BulletTimeFreezeOrbit, BULLET_TIME_FREEZE_ORBIT_DURATION } from "./demos/camera/tension-camera-moves/BulletTimeFreezeOrbit";
import { PullBackIsolation, PULL_BACK_ISOLATION_DURATION } from "./demos/camera/tension-camera-moves/PullBackIsolation";
import { Terminal3D, TERMINAL_3D_DURATION } from "./demos/camera/terminal-3d/Terminal3D";
import { BeforeAfterSliderScrub, BEFORE_AFTER_SLIDER_SCRUB_DURATION } from "./demos/data/before-after-slider-scrub/BeforeAfterSliderScrub";
import { AxisRescaleShockV2, AXIS_RESCALE_SHOCK_V2_DURATION } from "./demos/data/chart-live-moves/AxisRescaleShockV2";
import { OscilloscopeStreamV2, OSCILLOSCOPE_STREAM_V2_DURATION } from "./demos/data/chart-live-moves/OscilloscopeStreamV2";
import { UnitDotSwarmRegroupV2, UNIT_DOT_SWARM_REGROUP_V2_DURATION } from "./demos/data/chart-live-moves/UnitDotSwarmRegroupV2";
import { NeedleSweepSelftest, NEEDLE_SWEEP_SELFTEST_DURATION } from "./demos/data/gauge-readout-moves/NeedleSweepSelftest";
import { TapeScrollFixedPointer, TAPE_SCROLL_FIXED_POINTER_DURATION } from "./demos/data/gauge-readout-moves/TapeScrollFixedPointer";
import { BrakeReticleLock, BRAKE_RETICLE_LOCK_DURATION } from "./demos/data/scroll-brake-moves/BrakeReticleLock";
import { ChangelogScrollBrake, CHANGELOG_SCROLL_BRAKE_DURATION } from "./demos/data/scroll-brake-moves/ChangelogScrollBrake";
import { TimelineTravel, TIMELINE_TRAVEL_DURATION } from "./demos/data/timeline-travel/TimelineTravel";
import { AssembleThenTypeFlyin, ASSEMBLE_THEN_TYPE_FLYIN_DURATION } from "./demos/effects/assemble-then-type-flyin/AssembleThenTypeFlyin";
import { AuroraBloomBgFlip, AURORA_BLOOM_BG_FLIP_DURATION } from "./demos/effects/aurora-bloom-bg-flip/AuroraBloomBgFlip";
import { BrandFrameSnap, BRAND_FRAME_SNAP_DURATION } from "./demos/effects/brand-frame-snap/BrandFrameSnap";
import { ReticleLockOn, RETICLE_LOCK_ON_DURATION } from "./demos/effects/fui-hud-moves/ReticleLockOn";
import { FlylineArc, FLYLINE_ARC_DURATION } from "./demos/effects/glow-flyline-moves/FlylineArc";
import { GlowOrbAmbient, GLOW_ORB_AMBIENT_DURATION } from "./demos/effects/glow-flyline-moves/GlowOrbAmbient";
import { OrbFlylineRelay, ORB_FLYLINE_RELAY_DURATION } from "./demos/effects/glow-flyline-moves/OrbFlylineRelay";
import { AttentionBounce, ATTENTION_BOUNCE_DURATION } from "./demos/effects/icon-performance-moves/AttentionBounce";
import { AnimeImpact, ANIME_IMPACT_DURATION } from "./demos/effects/impact-feedback/AnimeImpact";
import { HitCounter, HIT_COUNTER_DURATION } from "./demos/effects/impact-feedback/HitCounter";
import { SheenSweepRetry, SHEEN_SWEEP_RETRY_DURATION } from "./demos/effects/light-play-moves/SheenSweepRetry";
import { SpotlightSweepReveal, SPOTLIGHT_SWEEP_REVEAL_DURATION } from "./demos/effects/light-play-moves/SpotlightSweepReveal";
import { RadialRipplePhoneChips, RADIAL_RIPPLE_PHONE_CHIPS_DURATION } from "./demos/effects/radial-ripple-phone-chips/RadialRipplePhoneChips";
import { RisoMisregistrationHit, RISO_MISREGISTRATION_HIT_DURATION } from "./demos/effects/riso-print-hits/RisoMisregistrationHit";
import { ScanBracketSweep, SCAN_BRACKET_SWEEP_DURATION } from "./demos/effects/scan-bracket-sweep/ScanBracketSweep";
import { ScanlineAnnotateFocus, SCANLINE_ANNOTATE_FOCUS_DURATION } from "./demos/effects/scanline-annotate-focus/ScanlineAnnotateFocus";
import { ScanlineAssembleFlyin, SCANLINE_ASSEMBLE_FLYIN_DURATION } from "./demos/effects/scanline-assemble-flyin/ScanlineAssembleFlyin";
import { ImpactBurstKit, IMPACT_BURST_KIT_DURATION } from "./demos/effects/slam-entrance-moves/ImpactBurstKit";
import { KanadaPerspectiveSnap, KANADA_PERSPECTIVE_SNAP_DURATION } from "./demos/effects/slam-entrance-moves/KanadaPerspectiveSnap";
import { ScoreSlam, SCORE_SLAM_DURATION } from "./demos/effects/slam-entrance-moves/ScoreSlam";
import { CornerSpotlightReveal, CORNER_SPOTLIGHT_REVEAL_DURATION } from "./demos/effects/spotlight-sweep-moves/CornerSpotlightReveal";
import { GlowWakeSleepPanel, GLOW_WAKE_SLEEP_PANEL_DURATION } from "./demos/effects/spotlight-sweep-moves/GlowWakeSleepPanel";
import { SlideSpotlightPan, SLIDE_SPOTLIGHT_PAN_DURATION } from "./demos/effects/spotlight-sweep-moves/SlideSpotlightPan";
import { AutolayoutGapDial, AUTOLAYOUT_GAP_DIAL_DURATION } from "./demos/interaction/autolayout-gap-dial/AutolayoutGapDial";
import { DiagramCascadeBuild, DIAGRAM_CASCADE_BUILD_DURATION } from "./demos/interaction/canvas-materialize-moves/DiagramCascadeBuild";
import { PanelToCanvasMaterialize, PANEL_TO_CANVAS_MATERIALIZE_DURATION } from "./demos/interaction/canvas-materialize-moves/PanelToCanvasMaterialize";
import { ChipGridSingleSelectBlackout, CHIP_GRID_SINGLE_SELECT_BLACKOUT_DURATION } from "./demos/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout";
import { CursorCastEnsemble, CURSOR_CAST_ENSEMBLE_DURATION } from "./demos/interaction/collab-cursor-moves/CursorCastEnsemble";
import { GlassPillDictationTyping, GLASS_PILL_DICTATION_TYPING_DURATION } from "./demos/interaction/glass-pill-dictation-typing/GlassPillDictationTyping";
import { HashtagToPillMaterialize, HASHTAG_TO_PILL_MATERIALIZE_DURATION } from "./demos/interaction/hashtag-to-pill-materialize/HashtagToPillMaterialize";
import { PickerCarouselFeatureCycle, PICKER_CAROUSEL_FEATURE_CYCLE_DURATION } from "./demos/interaction/picker-carousel-feature-cycle/PickerCarouselFeatureCycle";
import { SegmentedThumbHero, SEGMENTED_THUMB_HERO_DURATION } from "./demos/interaction/segmented-thumb-hero/SegmentedThumbHero";
import { PaletteThemeRipple, PALETTE_THEME_RIPPLE_DURATION } from "./demos/interaction/theme-switch-moves/PaletteThemeRipple";
import { ThemeSweepToggle, THEME_SWEEP_TOGGLE_DURATION } from "./demos/interaction/theme-switch-moves/ThemeSweepToggle";
import { TypeAndFilter, TYPE_AND_FILTER_DURATION } from "./demos/interaction/type-and-filter/TypeAndFilter";
import { VoiceWaveformLive, VOICE_WAVEFORM_LIVE_DURATION } from "./demos/interaction/voice-waveform-live/VoiceWaveformLive";
import { CraneRiseReveal, CRANE_RISE_REVEAL_DURATION } from "./demos/opening/crane-rise-reveal/CraneRiseReveal";
import { DatavizLandscapeOpen, DATAVIZ_LANDSCAPE_OPEN_DURATION } from "./demos/opening/dataviz-landscape-open/DatavizLandscapeOpen";
import { Fracture, FRACTURE_DURATION } from "./demos/opening/fracture/Fracture";
import { IconFieldColorize, ICON_FIELD_COLORIZE_DURATION } from "./demos/opening/icon-field-colorize/IconFieldColorize";
import { LetterspaceMaterialize, LETTERSPACE_MATERIALIZE_DURATION } from "./demos/opening/letterspace-materialize/LetterspaceMaterialize";
import { MagicianCardFlourish, MAGICIAN_CARD_FLOURISH_DURATION } from "./demos/opening/magician-card-flourish/MagicianCardFlourish";
import { OrbitRingTitleOpen, ORBIT_RING_TITLE_OPEN_DURATION } from "./demos/opening/orbit-ring-title-open/OrbitRingTitleOpen";
import { SpotlightHeroCard, SPOTLIGHT_HERO_CARD_DURATION } from "./demos/opening/spotlight-hero-card/SpotlightHeroCard";
import { StrokeSegmentBuild, STROKE_SEGMENT_BUILD_DURATION } from "./demos/opening/stroke-segment-build/StrokeSegmentBuild";
import { TextAsMask, TEXT_AS_MASK_DURATION } from "./demos/opening/text-as-mask/TextAsMask";
import { GrainDissolve, GRAIN_DISSOLVE_DURATION } from "./demos/outro/grain-dissolve/GrainDissolve";
import { LogoShrinkWordmarkLockup, LOGO_SHRINK_WORDMARK_LOCKUP_DURATION } from "./demos/outro/logo-shrink-wordmark-lockup/LogoShrinkWordmarkLockup";
import { NeonTripleMarquee, NEON_TRIPLE_MARQUEE_DURATION } from "./demos/outro/neon-triple-marquee/NeonTripleMarquee";
import { OutroGroupPhotoLaunch, OUTRO_GROUP_PHOTO_LAUNCH_DURATION } from "./demos/outro/outro-group-photo-launch/OutroGroupPhotoLaunch";
import { UiStripAwayOutro, UI_STRIP_AWAY_OUTRO_DURATION } from "./demos/outro/ui-strip-away-outro/UiStripAwayOutro";
import { IconFlipBloomLogo, ICON_FLIP_BLOOM_LOGO_DURATION } from "./demos/outro/ui-to-brand-morph/IconFlipBloomLogo";
import { InputMorphsIntoLogo, INPUT_MORPHS_INTO_LOGO_DURATION } from "./demos/outro/ui-to-brand-morph/InputMorphsIntoLogo";
import { PaparazziFlash, PAPARAZZI_FLASH_DURATION } from "./demos/rhythm/beat-cut-moves/PaparazziFlash";
import { BeatStepListThemeCycle, BEAT_STEP_LIST_THEME_CYCLE_DURATION } from "./demos/rhythm/beat-step-list-theme-cycle/BeatStepListThemeCycle";
import { ComicPanelSplit, COMIC_PANEL_SPLIT_DURATION } from "./demos/rhythm/panel-grid-moves/ComicPanelSplit";
import { QuadSplitParallelScenes, QUAD_SPLIT_PARALLEL_SCENES_DURATION } from "./demos/rhythm/quad-split-parallel-scenes/QuadSplitParallelScenes";
import { JumpCutPunchIn, JUMP_CUT_PUNCH_IN_DURATION } from "./demos/rhythm/rhythm-interrupt-moves/JumpCutPunchIn";
import { SakugaTimingShift, SAKUGA_TIMING_SHIFT_DURATION } from "./demos/rhythm/sakuga-timing-shift/SakugaTimingShift";
import { FreezeAnnotateReal, FREEZEANNOTATE_DUR } from "./demos/rhythm/speed-ramp-freeze/FreezeAnnotateReal";
import { TrailerBumper, TRAILER_BUMPER_DURATION } from "./demos/rhythm/trailer-grammar-moves/TrailerBumper";
import { BottomPushStackWipe, BOTTOM_PUSH_STACK_WIPE_DURATION } from "./demos/transition/bottom-push-stack-wipe/BottomPushStackWipe";
import { CardFlipReveal, CARD_FLIP_REVEAL_DURATION } from "./demos/transition/card-flip-reveal/CardFlipReveal";
import { CardFlockTumble, CARD_FLOCK_TUMBLE_DURATION } from "./demos/transition/card-flock-tumble/CardFlockTumble";
import { CircleMatchIris, CIRCLE_MATCH_IRIS_DURATION } from "./demos/transition/circle-match-iris/CircleMatchIris";
import { GradientTransition, GRADIENT_TRANSITION_DURATION } from "./demos/transition/gradient-transition/GradientTransition";
import { LineCarryTransition, LINE_CARRY_TRANSITION_DURATION } from "./demos/transition/line-carry-transition/LineCarryTransition";
import { MosaicReframe, MOSAIC_REFRAME_DURATION } from "./demos/transition/mosaic-reframe/MosaicReframe";
import { BarnDoorSplit, BARN_DOOR_SPLIT_DURATION } from "./demos/transition/page-turn-transitions/BarnDoorSplit";
import { InkBleedReveal, INK_BLEED_REVEAL_DURATION } from "./demos/transition/print-texture-transitions/InkBleedReveal";
import { PortalWipeV2, PORTAL_WIPE_V2_DURATION } from "./demos/transition/shot-transitions/PortalWipeV2";
import { WhipBrakeReal, WHIPBRAKE_DUR } from "./demos/transition/shot-transitions/WhipBrakeReal";
import { GlitchDisplace, GLITCH_DISPLACE_DURATION } from "./demos/transition/tear-streak-transitions/GlitchDisplace";
import { InvisibleCut, INVISIBLE_CUT_DURATION } from "./demos/transition/transition-hidden-cut/InvisibleCut";
import { LightLeakBurn, LIGHT_LEAK_BURN_DURATION } from "./demos/transition/transition-hidden-cut/LightLeakBurn";
import { VersusSlam, VERSUS_SLAM_DURATION } from "./demos/transition/transition-hidden-cut/VersusSlam";
import { LetterformZoom, LETTERFORM_ZOOM_DURATION } from "./demos/transition/transition-travel/LetterformZoom";
import { WhiteFlashLogoSimplifyCut, WHITE_FLASH_LOGO_SIMPLIFY_CUT_DURATION } from "./demos/transition/white-flash-logo-simplify-cut/WhiteFlashLogoSimplifyCut";
import { BlindsSlice, BLINDS_SLICE_DURATION } from "./demos/transition/wipe-transitions/BlindsSlice";
import { BlurSlide, BLUR_SLIDE_DURATION } from "./demos/typography/blur-slide/BlurSlide";
import { BraceExpand, BRACE_EXPAND_DURATION } from "./demos/typography/brace-expand/BraceExpand";
import { BrandInkOpen, BRAND_INK_OPEN_DURATION } from "./demos/typography/brand-ink-open/BrandInkOpen";
import { CountdownArcScatter, COUNTDOWN_ARC_SCATTER_DURATION } from "./demos/typography/countdown-arc-scatter/CountdownArcScatter";
import { FlyingWords, FLYING_WORDS_DURATION } from "./demos/typography/flying-words/FlyingWords";
import { GlitchCycle, GLITCH_CYCLE_DURATION } from "./demos/typography/glitch-cycle/GlitchCycle";
import { GradientWordSweep, GRADIENT_WORD_SWEEP_DURATION } from "./demos/typography/gradient-word-sweep/GradientWordSweep";
import { LeadWordZoomAssemble, LEAD_WORD_ZOOM_ASSEMBLE_DURATION } from "./demos/typography/lead-word-zoom-assemble/LeadWordZoomAssemble";
import { MarkerUnderlineTitle, MARKER_UNDERLINE_TITLE_DURATION } from "./demos/typography/marker-underline-title/MarkerUnderlineTitle";
import { OutlineWordFill, OUTLINE_WORD_FILL_DURATION } from "./demos/typography/outline-word-fill/OutlineWordFill";
import { PaperTitleCard, PAPER_TITLE_CARD_DURATION } from "./demos/typography/paper-title-card/PaperTitleCard";
import { PillChipSlotCycleHandled, PILL_CHIP_SLOT_CYCLE_HANDLED_DURATION } from "./demos/typography/pill-chip-slot-cycle-handled/PillChipSlotCycleHandled";
import { PillSlotCycle, PILL_SLOT_CYCLE_DURATION } from "./demos/typography/pill-slot-cycle/PillSlotCycle";
import { TextColumnConverge, TEXT_COLUMN_CONVERGE_DURATION } from "./demos/typography/text-column-converge/TextColumnConverge";
import { TitleDemoteToLabel, TITLE_DEMOTE_TO_LABEL_DURATION } from "./demos/typography/title-demote-to-label/TitleDemoteToLabel";
import { LetterformDriftAssembly, LETTERFORM_DRIFT_ASSEMBLY_DURATION } from "./demos/typography/type-assembly-moves/LetterformDriftAssembly";
import { SplitTextStagger, SPLIT_TEXT_STAGGER_DURATION } from "./demos/typography/type-assembly-moves/SplitTextStagger";
import { TextOnPath, TEXT_ON_PATH_DURATION } from "./demos/typography/type-assembly-moves/TextOnPath";
import { LetterDropPhysics, LETTER_DROP_PHYSICS_DURATION } from "./demos/typography/type-entrance-moves/LetterDropPhysics";
import { FontWeightPump, FONT_WEIGHT_PUMP_DURATION } from "./demos/typography/type-rhythm-sync/FontWeightPump";
import { KaraokeFillSync, KARAOKE_FILL_SYNC_DURATION } from "./demos/typography/type-rhythm-sync/KaraokeFillSync";
import { TypewriterErrorRetype, TYPEWRITER_ERROR_RETYPE_DURATION } from "./demos/typography/typewriter-moves/TypewriterErrorRetype";
import { VerticalWordRollBlurCycle, VERTICAL_WORD_ROLL_BLUR_CYCLE_DURATION } from "./demos/typography/vertical-word-roll-blur-cycle/VerticalWordRollBlurCycle";
import { WordRelayFilmstrip, WORD_RELAY_FILMSTRIP_DURATION } from "./demos/typography/word-relay-filmstrip/WordRelayFilmstrip";
import { WordRelayGeometry, WORD_RELAY_GEOMETRY_DURATION } from "./demos/typography/word-relay-geometry/WordRelayGeometry";
import { AvatarBracketCarousel, AVATAR_BRACKET_CAROUSEL_DURATION } from "./demos/ui-entrance/avatar-bracket-carousel/AvatarBracketCarousel";
import { BezierSourceConvergeMerge, BEZIER_SOURCE_CONVERGE_MERGE_DURATION } from "./demos/ui-entrance/bezier-source-converge-merge/BezierSourceConvergeMerge";
import { CardStack, CARD_STACK_DURATION } from "./demos/ui-entrance/card-stack/CardStack";
import { Carousel3D, CAROUSEL_3D_DURATION } from "./demos/ui-entrance/carousel-3d/Carousel3D";
import { ClonerDepthEcho, CLONER_DEPTH_ECHO_DURATION } from "./demos/ui-entrance/cloner-depth-echo/ClonerDepthEcho";
import { DeckDealFlyin, DECK_DEAL_FLYIN_DURATION } from "./demos/ui-entrance/deck-deal-flyin/DeckDealFlyin";
import { DocParkLeftPillDeal, DOC_PARK_LEFT_PILL_DEAL_DURATION } from "./demos/ui-entrance/doc-park-left-pill-deal/DocParkLeftPillDeal";
import { DocumentTypewriterReveal, DOCUMENT_TYPEWRITER_REVEAL_DURATION } from "./demos/ui-entrance/document-typewriter-reveal/DocumentTypewriterReveal";
import { DrawSvgTrace, DRAW_SVG_TRACE_DURATION } from "./demos/ui-entrance/draw-svg-trace/DrawSvgTrace";
import { ContactShadowLift, CONTACT_SHADOW_LIFT_DURATION } from "./demos/ui-entrance/element-body-moves/ContactShadowLift";
import { IntegrationHubMap, INTEGRATION_HUB_MAP_DURATION } from "./demos/ui-entrance/integration-hub-map/IntegrationHubMap";
import { ListReveal, LIST_REVEAL_DURATION } from "./demos/ui-entrance/list-reveal/ListReveal";
import { ListStackPress, LIST_STACK_PRESS_DURATION } from "./demos/ui-entrance/list-stack-press/ListStackPress";
import { NeonFrameForerun, NEON_FRAME_FORERUN_DURATION } from "./demos/ui-entrance/neon-frame-forerun/NeonFrameForerun";
import { NeonFrameForerunOrbit, NEON_FRAME_FORERUN_ORBIT_DURATION } from "./demos/ui-entrance/neon-frame-orbit-drop/NeonFrameForerunOrbit";
import { PageWaterfallWall, PAGE_WATERFALL_WALL_DURATION } from "./demos/ui-entrance/page-waterfall-wall/PageWaterfallWall";
import { ProductCardProgressiveAssemble, PRODUCT_CARD_PROGRESSIVE_ASSEMBLE_DURATION } from "./demos/ui-entrance/product-card-progressive-assemble/ProductCardProgressiveAssemble";
import { RadialWave, RADIAL_WAVE_DURATION } from "./demos/ui-entrance/radial-wave/RadialWave";
import { ResearchCardStackScroll, RESEARCH_CARD_STACK_SCROLL_DURATION } from "./demos/ui-entrance/research-card-stack-scroll/ResearchCardStackScroll";
import { RowEmbed, ROW_EMBED_DURATION } from "./demos/ui-entrance/row-embed/RowEmbed";
import { ValueStaggerGradient, VALUE_STAGGER_GRADIENT_DURATION } from "./demos/ui-entrance/value-stagger-gradient/ValueStaggerGradient";
import { BentoLightUp, BENTO_LIGHT_UP_DURATION } from "./demos/ui-entrance/wall-reveal-moves/BentoLightUp";
import { WireframeDrawOn, WIREFRAME_DRAW_ON_DURATION } from "./demos/ui-entrance/wall-reveal-moves/WireframeDrawOn";

export type TomaDeCatalogo = {
  id: string;
  categoria: string;
  ficha: string;
  duracion: number;
  componente: ComponentType;
};

export const catalogo: TomaDeCatalogo[] = [
  { id: "Basic3DScene", categoria: "camera", ficha: "basic-3d-scene", duracion: BASIC_3D_SCENE_DURATION, componente: Basic3DScene },
  { id: "CrashImpactReal", categoria: "camera", ficha: "crash-zoom-punch", duracion: CRASHIMPACT_DUR, componente: CrashImpactReal },
  { id: "CrashZoomReal", categoria: "camera", ficha: "crash-zoom-punch", duracion: CRASHZOOM_DUR, componente: CrashZoomReal },
  { id: "CursorFlyover", categoria: "camera", ficha: "cursor-flyover", duracion: CURSOR_FLYOVER_DURATION, componente: CursorFlyover },
  { id: "MultiplaneReal", categoria: "camera", ficha: "depth-layer-moves", duracion: MULTIPLANE_DUR, componente: MultiplaneReal },
  { id: "GrazeFaceTour", categoria: "camera", ficha: "graze-face-tour", duracion: GRAZE_FACE_TOUR_DURATION, componente: GrazeFaceTour },
  { id: "OverheadTabletopDrop", categoria: "camera", ficha: "overhead-camera-moves", duracion: OVERHEAD_TABLETOP_DROP_DURATION, componente: OverheadTabletopDrop },
  { id: "TiltReveal", categoria: "camera", ficha: "overhead-camera-moves", duracion: TILT_REVEAL_DURATION, componente: TiltReveal },
  { id: "DroneDiveLanding", categoria: "camera", ficha: "space-camera-moves", duracion: DRONE_DIVE_LANDING_DURATION, componente: DroneDiveLanding },
  { id: "ExplodedView", categoria: "camera", ficha: "space-camera-moves", duracion: EXPLODED_VIEW_DURATION, componente: ExplodedView },
  { id: "SteepTiltGlide", categoria: "camera", ficha: "steep-tilt-glide", duracion: STEEP_TILT_GLIDE_DURATION, componente: SteepTiltGlide },
  { id: "BulletTimeFreezeOrbit", categoria: "camera", ficha: "tension-camera-moves", duracion: BULLET_TIME_FREEZE_ORBIT_DURATION, componente: BulletTimeFreezeOrbit },
  { id: "PullBackIsolation", categoria: "camera", ficha: "tension-camera-moves", duracion: PULL_BACK_ISOLATION_DURATION, componente: PullBackIsolation },
  { id: "Terminal3D", categoria: "camera", ficha: "terminal-3d", duracion: TERMINAL_3D_DURATION, componente: Terminal3D },
  { id: "BeforeAfterSliderScrub", categoria: "data", ficha: "before-after-slider-scrub", duracion: BEFORE_AFTER_SLIDER_SCRUB_DURATION, componente: BeforeAfterSliderScrub },
  { id: "AxisRescaleShockV2", categoria: "data", ficha: "chart-live-moves", duracion: AXIS_RESCALE_SHOCK_V2_DURATION, componente: AxisRescaleShockV2 },
  { id: "OscilloscopeStreamV2", categoria: "data", ficha: "chart-live-moves", duracion: OSCILLOSCOPE_STREAM_V2_DURATION, componente: OscilloscopeStreamV2 },
  { id: "UnitDotSwarmRegroupV2", categoria: "data", ficha: "chart-live-moves", duracion: UNIT_DOT_SWARM_REGROUP_V2_DURATION, componente: UnitDotSwarmRegroupV2 },
  { id: "NeedleSweepSelftest", categoria: "data", ficha: "gauge-readout-moves", duracion: NEEDLE_SWEEP_SELFTEST_DURATION, componente: NeedleSweepSelftest },
  { id: "TapeScrollFixedPointer", categoria: "data", ficha: "gauge-readout-moves", duracion: TAPE_SCROLL_FIXED_POINTER_DURATION, componente: TapeScrollFixedPointer },
  { id: "BrakeReticleLock", categoria: "data", ficha: "scroll-brake-moves", duracion: BRAKE_RETICLE_LOCK_DURATION, componente: BrakeReticleLock },
  { id: "ChangelogScrollBrake", categoria: "data", ficha: "scroll-brake-moves", duracion: CHANGELOG_SCROLL_BRAKE_DURATION, componente: ChangelogScrollBrake },
  { id: "TimelineTravel", categoria: "data", ficha: "timeline-travel", duracion: TIMELINE_TRAVEL_DURATION, componente: TimelineTravel },
  { id: "AssembleThenTypeFlyin", categoria: "effects", ficha: "assemble-then-type-flyin", duracion: ASSEMBLE_THEN_TYPE_FLYIN_DURATION, componente: AssembleThenTypeFlyin },
  { id: "AuroraBloomBgFlip", categoria: "effects", ficha: "aurora-bloom-bg-flip", duracion: AURORA_BLOOM_BG_FLIP_DURATION, componente: AuroraBloomBgFlip },
  { id: "BrandFrameSnap", categoria: "effects", ficha: "brand-frame-snap", duracion: BRAND_FRAME_SNAP_DURATION, componente: BrandFrameSnap },
  { id: "ReticleLockOn", categoria: "effects", ficha: "fui-hud-moves", duracion: RETICLE_LOCK_ON_DURATION, componente: ReticleLockOn },
  { id: "FlylineArc", categoria: "effects", ficha: "glow-flyline-moves", duracion: FLYLINE_ARC_DURATION, componente: FlylineArc },
  { id: "GlowOrbAmbient", categoria: "effects", ficha: "glow-flyline-moves", duracion: GLOW_ORB_AMBIENT_DURATION, componente: GlowOrbAmbient },
  { id: "OrbFlylineRelay", categoria: "effects", ficha: "glow-flyline-moves", duracion: ORB_FLYLINE_RELAY_DURATION, componente: OrbFlylineRelay },
  { id: "AttentionBounce", categoria: "effects", ficha: "icon-performance-moves", duracion: ATTENTION_BOUNCE_DURATION, componente: AttentionBounce },
  { id: "AnimeImpact", categoria: "effects", ficha: "impact-feedback", duracion: ANIME_IMPACT_DURATION, componente: AnimeImpact },
  { id: "HitCounter", categoria: "effects", ficha: "impact-feedback", duracion: HIT_COUNTER_DURATION, componente: HitCounter },
  { id: "SheenSweepRetry", categoria: "effects", ficha: "light-play-moves", duracion: SHEEN_SWEEP_RETRY_DURATION, componente: SheenSweepRetry },
  { id: "SpotlightSweepReveal", categoria: "effects", ficha: "light-play-moves", duracion: SPOTLIGHT_SWEEP_REVEAL_DURATION, componente: SpotlightSweepReveal },
  { id: "RadialRipplePhoneChips", categoria: "effects", ficha: "radial-ripple-phone-chips", duracion: RADIAL_RIPPLE_PHONE_CHIPS_DURATION, componente: RadialRipplePhoneChips },
  { id: "RisoMisregistrationHit", categoria: "effects", ficha: "riso-print-hits", duracion: RISO_MISREGISTRATION_HIT_DURATION, componente: RisoMisregistrationHit },
  { id: "ScanBracketSweep", categoria: "effects", ficha: "scan-bracket-sweep", duracion: SCAN_BRACKET_SWEEP_DURATION, componente: ScanBracketSweep },
  { id: "ScanlineAnnotateFocus", categoria: "effects", ficha: "scanline-annotate-focus", duracion: SCANLINE_ANNOTATE_FOCUS_DURATION, componente: ScanlineAnnotateFocus },
  { id: "ScanlineAssembleFlyin", categoria: "effects", ficha: "scanline-assemble-flyin", duracion: SCANLINE_ASSEMBLE_FLYIN_DURATION, componente: ScanlineAssembleFlyin },
  { id: "ImpactBurstKit", categoria: "effects", ficha: "slam-entrance-moves", duracion: IMPACT_BURST_KIT_DURATION, componente: ImpactBurstKit },
  { id: "KanadaPerspectiveSnap", categoria: "effects", ficha: "slam-entrance-moves", duracion: KANADA_PERSPECTIVE_SNAP_DURATION, componente: KanadaPerspectiveSnap },
  { id: "ScoreSlam", categoria: "effects", ficha: "slam-entrance-moves", duracion: SCORE_SLAM_DURATION, componente: ScoreSlam },
  { id: "CornerSpotlightReveal", categoria: "effects", ficha: "spotlight-sweep-moves", duracion: CORNER_SPOTLIGHT_REVEAL_DURATION, componente: CornerSpotlightReveal },
  { id: "GlowWakeSleepPanel", categoria: "effects", ficha: "spotlight-sweep-moves", duracion: GLOW_WAKE_SLEEP_PANEL_DURATION, componente: GlowWakeSleepPanel },
  { id: "SlideSpotlightPan", categoria: "effects", ficha: "spotlight-sweep-moves", duracion: SLIDE_SPOTLIGHT_PAN_DURATION, componente: SlideSpotlightPan },
  { id: "AutolayoutGapDial", categoria: "interaction", ficha: "autolayout-gap-dial", duracion: AUTOLAYOUT_GAP_DIAL_DURATION, componente: AutolayoutGapDial },
  { id: "DiagramCascadeBuild", categoria: "interaction", ficha: "canvas-materialize-moves", duracion: DIAGRAM_CASCADE_BUILD_DURATION, componente: DiagramCascadeBuild },
  { id: "PanelToCanvasMaterialize", categoria: "interaction", ficha: "canvas-materialize-moves", duracion: PANEL_TO_CANVAS_MATERIALIZE_DURATION, componente: PanelToCanvasMaterialize },
  { id: "ChipGridSingleSelectBlackout", categoria: "interaction", ficha: "chip-grid-single-select-blackout", duracion: CHIP_GRID_SINGLE_SELECT_BLACKOUT_DURATION, componente: ChipGridSingleSelectBlackout },
  { id: "CursorCastEnsemble", categoria: "interaction", ficha: "collab-cursor-moves", duracion: CURSOR_CAST_ENSEMBLE_DURATION, componente: CursorCastEnsemble },
  { id: "GlassPillDictationTyping", categoria: "interaction", ficha: "glass-pill-dictation-typing", duracion: GLASS_PILL_DICTATION_TYPING_DURATION, componente: GlassPillDictationTyping },
  { id: "HashtagToPillMaterialize", categoria: "interaction", ficha: "hashtag-to-pill-materialize", duracion: HASHTAG_TO_PILL_MATERIALIZE_DURATION, componente: HashtagToPillMaterialize },
  { id: "PickerCarouselFeatureCycle", categoria: "interaction", ficha: "picker-carousel-feature-cycle", duracion: PICKER_CAROUSEL_FEATURE_CYCLE_DURATION, componente: PickerCarouselFeatureCycle },
  { id: "SegmentedThumbHero", categoria: "interaction", ficha: "segmented-thumb-hero", duracion: SEGMENTED_THUMB_HERO_DURATION, componente: SegmentedThumbHero },
  { id: "PaletteThemeRipple", categoria: "interaction", ficha: "theme-switch-moves", duracion: PALETTE_THEME_RIPPLE_DURATION, componente: PaletteThemeRipple },
  { id: "ThemeSweepToggle", categoria: "interaction", ficha: "theme-switch-moves", duracion: THEME_SWEEP_TOGGLE_DURATION, componente: ThemeSweepToggle },
  { id: "TypeAndFilter", categoria: "interaction", ficha: "type-and-filter", duracion: TYPE_AND_FILTER_DURATION, componente: TypeAndFilter },
  { id: "VoiceWaveformLive", categoria: "interaction", ficha: "voice-waveform-live", duracion: VOICE_WAVEFORM_LIVE_DURATION, componente: VoiceWaveformLive },
  { id: "CraneRiseReveal", categoria: "opening", ficha: "crane-rise-reveal", duracion: CRANE_RISE_REVEAL_DURATION, componente: CraneRiseReveal },
  { id: "DatavizLandscapeOpen", categoria: "opening", ficha: "dataviz-landscape-open", duracion: DATAVIZ_LANDSCAPE_OPEN_DURATION, componente: DatavizLandscapeOpen },
  { id: "Fracture", categoria: "opening", ficha: "fracture", duracion: FRACTURE_DURATION, componente: Fracture },
  { id: "IconFieldColorize", categoria: "opening", ficha: "icon-field-colorize", duracion: ICON_FIELD_COLORIZE_DURATION, componente: IconFieldColorize },
  { id: "LetterspaceMaterialize", categoria: "opening", ficha: "letterspace-materialize", duracion: LETTERSPACE_MATERIALIZE_DURATION, componente: LetterspaceMaterialize },
  { id: "MagicianCardFlourish", categoria: "opening", ficha: "magician-card-flourish", duracion: MAGICIAN_CARD_FLOURISH_DURATION, componente: MagicianCardFlourish },
  { id: "OrbitRingTitleOpen", categoria: "opening", ficha: "orbit-ring-title-open", duracion: ORBIT_RING_TITLE_OPEN_DURATION, componente: OrbitRingTitleOpen },
  { id: "SpotlightHeroCard", categoria: "opening", ficha: "spotlight-hero-card", duracion: SPOTLIGHT_HERO_CARD_DURATION, componente: SpotlightHeroCard },
  { id: "StrokeSegmentBuild", categoria: "opening", ficha: "stroke-segment-build", duracion: STROKE_SEGMENT_BUILD_DURATION, componente: StrokeSegmentBuild },
  { id: "TextAsMask", categoria: "opening", ficha: "text-as-mask", duracion: TEXT_AS_MASK_DURATION, componente: TextAsMask },
  { id: "GrainDissolve", categoria: "outro", ficha: "grain-dissolve", duracion: GRAIN_DISSOLVE_DURATION, componente: GrainDissolve },
  { id: "LogoShrinkWordmarkLockup", categoria: "outro", ficha: "logo-shrink-wordmark-lockup", duracion: LOGO_SHRINK_WORDMARK_LOCKUP_DURATION, componente: LogoShrinkWordmarkLockup },
  { id: "NeonTripleMarquee", categoria: "outro", ficha: "neon-triple-marquee", duracion: NEON_TRIPLE_MARQUEE_DURATION, componente: NeonTripleMarquee },
  { id: "OutroGroupPhotoLaunch", categoria: "outro", ficha: "outro-group-photo-launch", duracion: OUTRO_GROUP_PHOTO_LAUNCH_DURATION, componente: OutroGroupPhotoLaunch },
  { id: "UiStripAwayOutro", categoria: "outro", ficha: "ui-strip-away-outro", duracion: UI_STRIP_AWAY_OUTRO_DURATION, componente: UiStripAwayOutro },
  { id: "IconFlipBloomLogo", categoria: "outro", ficha: "ui-to-brand-morph", duracion: ICON_FLIP_BLOOM_LOGO_DURATION, componente: IconFlipBloomLogo },
  { id: "InputMorphsIntoLogo", categoria: "outro", ficha: "ui-to-brand-morph", duracion: INPUT_MORPHS_INTO_LOGO_DURATION, componente: InputMorphsIntoLogo },
  { id: "PaparazziFlash", categoria: "rhythm", ficha: "beat-cut-moves", duracion: PAPARAZZI_FLASH_DURATION, componente: PaparazziFlash },
  { id: "BeatStepListThemeCycle", categoria: "rhythm", ficha: "beat-step-list-theme-cycle", duracion: BEAT_STEP_LIST_THEME_CYCLE_DURATION, componente: BeatStepListThemeCycle },
  { id: "ComicPanelSplit", categoria: "rhythm", ficha: "panel-grid-moves", duracion: COMIC_PANEL_SPLIT_DURATION, componente: ComicPanelSplit },
  { id: "QuadSplitParallelScenes", categoria: "rhythm", ficha: "quad-split-parallel-scenes", duracion: QUAD_SPLIT_PARALLEL_SCENES_DURATION, componente: QuadSplitParallelScenes },
  { id: "JumpCutPunchIn", categoria: "rhythm", ficha: "rhythm-interrupt-moves", duracion: JUMP_CUT_PUNCH_IN_DURATION, componente: JumpCutPunchIn },
  { id: "SakugaTimingShift", categoria: "rhythm", ficha: "sakuga-timing-shift", duracion: SAKUGA_TIMING_SHIFT_DURATION, componente: SakugaTimingShift },
  { id: "FreezeAnnotateReal", categoria: "rhythm", ficha: "speed-ramp-freeze", duracion: FREEZEANNOTATE_DUR, componente: FreezeAnnotateReal },
  { id: "TrailerBumper", categoria: "rhythm", ficha: "trailer-grammar-moves", duracion: TRAILER_BUMPER_DURATION, componente: TrailerBumper },
  { id: "BottomPushStackWipe", categoria: "transition", ficha: "bottom-push-stack-wipe", duracion: BOTTOM_PUSH_STACK_WIPE_DURATION, componente: BottomPushStackWipe },
  { id: "CardFlipReveal", categoria: "transition", ficha: "card-flip-reveal", duracion: CARD_FLIP_REVEAL_DURATION, componente: CardFlipReveal },
  { id: "CardFlockTumble", categoria: "transition", ficha: "card-flock-tumble", duracion: CARD_FLOCK_TUMBLE_DURATION, componente: CardFlockTumble },
  { id: "CircleMatchIris", categoria: "transition", ficha: "circle-match-iris", duracion: CIRCLE_MATCH_IRIS_DURATION, componente: CircleMatchIris },
  { id: "GradientTransition", categoria: "transition", ficha: "gradient-transition", duracion: GRADIENT_TRANSITION_DURATION, componente: GradientTransition },
  { id: "LineCarryTransition", categoria: "transition", ficha: "line-carry-transition", duracion: LINE_CARRY_TRANSITION_DURATION, componente: LineCarryTransition },
  { id: "MosaicReframe", categoria: "transition", ficha: "mosaic-reframe", duracion: MOSAIC_REFRAME_DURATION, componente: MosaicReframe },
  { id: "BarnDoorSplit", categoria: "transition", ficha: "page-turn-transitions", duracion: BARN_DOOR_SPLIT_DURATION, componente: BarnDoorSplit },
  { id: "InkBleedReveal", categoria: "transition", ficha: "print-texture-transitions", duracion: INK_BLEED_REVEAL_DURATION, componente: InkBleedReveal },
  { id: "PortalWipeV2", categoria: "transition", ficha: "shot-transitions", duracion: PORTAL_WIPE_V2_DURATION, componente: PortalWipeV2 },
  { id: "WhipBrakeReal", categoria: "transition", ficha: "shot-transitions", duracion: WHIPBRAKE_DUR, componente: WhipBrakeReal },
  { id: "GlitchDisplace", categoria: "transition", ficha: "tear-streak-transitions", duracion: GLITCH_DISPLACE_DURATION, componente: GlitchDisplace },
  { id: "InvisibleCut", categoria: "transition", ficha: "transition-hidden-cut", duracion: INVISIBLE_CUT_DURATION, componente: InvisibleCut },
  { id: "LightLeakBurn", categoria: "transition", ficha: "transition-hidden-cut", duracion: LIGHT_LEAK_BURN_DURATION, componente: LightLeakBurn },
  { id: "VersusSlam", categoria: "transition", ficha: "transition-hidden-cut", duracion: VERSUS_SLAM_DURATION, componente: VersusSlam },
  { id: "LetterformZoom", categoria: "transition", ficha: "transition-travel", duracion: LETTERFORM_ZOOM_DURATION, componente: LetterformZoom },
  { id: "WhiteFlashLogoSimplifyCut", categoria: "transition", ficha: "white-flash-logo-simplify-cut", duracion: WHITE_FLASH_LOGO_SIMPLIFY_CUT_DURATION, componente: WhiteFlashLogoSimplifyCut },
  { id: "BlindsSlice", categoria: "transition", ficha: "wipe-transitions", duracion: BLINDS_SLICE_DURATION, componente: BlindsSlice },
  { id: "BlurSlide", categoria: "typography", ficha: "blur-slide", duracion: BLUR_SLIDE_DURATION, componente: BlurSlide },
  { id: "BraceExpand", categoria: "typography", ficha: "brace-expand", duracion: BRACE_EXPAND_DURATION, componente: BraceExpand },
  { id: "BrandInkOpen", categoria: "typography", ficha: "brand-ink-open", duracion: BRAND_INK_OPEN_DURATION, componente: BrandInkOpen },
  { id: "CountdownArcScatter", categoria: "typography", ficha: "countdown-arc-scatter", duracion: COUNTDOWN_ARC_SCATTER_DURATION, componente: CountdownArcScatter },
  { id: "FlyingWords", categoria: "typography", ficha: "flying-words", duracion: FLYING_WORDS_DURATION, componente: FlyingWords },
  { id: "GlitchCycle", categoria: "typography", ficha: "glitch-cycle", duracion: GLITCH_CYCLE_DURATION, componente: GlitchCycle },
  { id: "GradientWordSweep", categoria: "typography", ficha: "gradient-word-sweep", duracion: GRADIENT_WORD_SWEEP_DURATION, componente: GradientWordSweep },
  { id: "LeadWordZoomAssemble", categoria: "typography", ficha: "lead-word-zoom-assemble", duracion: LEAD_WORD_ZOOM_ASSEMBLE_DURATION, componente: LeadWordZoomAssemble },
  { id: "MarkerUnderlineTitle", categoria: "typography", ficha: "marker-underline-title", duracion: MARKER_UNDERLINE_TITLE_DURATION, componente: MarkerUnderlineTitle },
  { id: "OutlineWordFill", categoria: "typography", ficha: "outline-word-fill", duracion: OUTLINE_WORD_FILL_DURATION, componente: OutlineWordFill },
  { id: "PaperTitleCard", categoria: "typography", ficha: "paper-title-card", duracion: PAPER_TITLE_CARD_DURATION, componente: PaperTitleCard },
  { id: "PillChipSlotCycleHandled", categoria: "typography", ficha: "pill-chip-slot-cycle-handled", duracion: PILL_CHIP_SLOT_CYCLE_HANDLED_DURATION, componente: PillChipSlotCycleHandled },
  { id: "PillSlotCycle", categoria: "typography", ficha: "pill-slot-cycle", duracion: PILL_SLOT_CYCLE_DURATION, componente: PillSlotCycle },
  { id: "TextColumnConverge", categoria: "typography", ficha: "text-column-converge", duracion: TEXT_COLUMN_CONVERGE_DURATION, componente: TextColumnConverge },
  { id: "TitleDemoteToLabel", categoria: "typography", ficha: "title-demote-to-label", duracion: TITLE_DEMOTE_TO_LABEL_DURATION, componente: TitleDemoteToLabel },
  { id: "LetterformDriftAssembly", categoria: "typography", ficha: "type-assembly-moves", duracion: LETTERFORM_DRIFT_ASSEMBLY_DURATION, componente: LetterformDriftAssembly },
  { id: "SplitTextStagger", categoria: "typography", ficha: "type-assembly-moves", duracion: SPLIT_TEXT_STAGGER_DURATION, componente: SplitTextStagger },
  { id: "TextOnPath", categoria: "typography", ficha: "type-assembly-moves", duracion: TEXT_ON_PATH_DURATION, componente: TextOnPath },
  { id: "LetterDropPhysics", categoria: "typography", ficha: "type-entrance-moves", duracion: LETTER_DROP_PHYSICS_DURATION, componente: LetterDropPhysics },
  { id: "FontWeightPump", categoria: "typography", ficha: "type-rhythm-sync", duracion: FONT_WEIGHT_PUMP_DURATION, componente: FontWeightPump },
  { id: "KaraokeFillSync", categoria: "typography", ficha: "type-rhythm-sync", duracion: KARAOKE_FILL_SYNC_DURATION, componente: KaraokeFillSync },
  { id: "TypewriterErrorRetype", categoria: "typography", ficha: "typewriter-moves", duracion: TYPEWRITER_ERROR_RETYPE_DURATION, componente: TypewriterErrorRetype },
  { id: "VerticalWordRollBlurCycle", categoria: "typography", ficha: "vertical-word-roll-blur-cycle", duracion: VERTICAL_WORD_ROLL_BLUR_CYCLE_DURATION, componente: VerticalWordRollBlurCycle },
  { id: "WordRelayFilmstrip", categoria: "typography", ficha: "word-relay-filmstrip", duracion: WORD_RELAY_FILMSTRIP_DURATION, componente: WordRelayFilmstrip },
  { id: "WordRelayGeometry", categoria: "typography", ficha: "word-relay-geometry", duracion: WORD_RELAY_GEOMETRY_DURATION, componente: WordRelayGeometry },
  { id: "AvatarBracketCarousel", categoria: "ui-entrance", ficha: "avatar-bracket-carousel", duracion: AVATAR_BRACKET_CAROUSEL_DURATION, componente: AvatarBracketCarousel },
  { id: "BezierSourceConvergeMerge", categoria: "ui-entrance", ficha: "bezier-source-converge-merge", duracion: BEZIER_SOURCE_CONVERGE_MERGE_DURATION, componente: BezierSourceConvergeMerge },
  { id: "CardStack", categoria: "ui-entrance", ficha: "card-stack", duracion: CARD_STACK_DURATION, componente: CardStack },
  { id: "Carousel3D", categoria: "ui-entrance", ficha: "carousel-3d", duracion: CAROUSEL_3D_DURATION, componente: Carousel3D },
  { id: "ClonerDepthEcho", categoria: "ui-entrance", ficha: "cloner-depth-echo", duracion: CLONER_DEPTH_ECHO_DURATION, componente: ClonerDepthEcho },
  { id: "DeckDealFlyin", categoria: "ui-entrance", ficha: "deck-deal-flyin", duracion: DECK_DEAL_FLYIN_DURATION, componente: DeckDealFlyin },
  { id: "DocParkLeftPillDeal", categoria: "ui-entrance", ficha: "doc-park-left-pill-deal", duracion: DOC_PARK_LEFT_PILL_DEAL_DURATION, componente: DocParkLeftPillDeal },
  { id: "DocumentTypewriterReveal", categoria: "ui-entrance", ficha: "document-typewriter-reveal", duracion: DOCUMENT_TYPEWRITER_REVEAL_DURATION, componente: DocumentTypewriterReveal },
  { id: "DrawSvgTrace", categoria: "ui-entrance", ficha: "draw-svg-trace", duracion: DRAW_SVG_TRACE_DURATION, componente: DrawSvgTrace },
  { id: "ContactShadowLift", categoria: "ui-entrance", ficha: "element-body-moves", duracion: CONTACT_SHADOW_LIFT_DURATION, componente: ContactShadowLift },
  { id: "IntegrationHubMap", categoria: "ui-entrance", ficha: "integration-hub-map", duracion: INTEGRATION_HUB_MAP_DURATION, componente: IntegrationHubMap },
  { id: "ListReveal", categoria: "ui-entrance", ficha: "list-reveal", duracion: LIST_REVEAL_DURATION, componente: ListReveal },
  { id: "ListStackPress", categoria: "ui-entrance", ficha: "list-stack-press", duracion: LIST_STACK_PRESS_DURATION, componente: ListStackPress },
  { id: "NeonFrameForerun", categoria: "ui-entrance", ficha: "neon-frame-forerun", duracion: NEON_FRAME_FORERUN_DURATION, componente: NeonFrameForerun },
  { id: "NeonFrameForerunOrbit", categoria: "ui-entrance", ficha: "neon-frame-orbit-drop", duracion: NEON_FRAME_FORERUN_ORBIT_DURATION, componente: NeonFrameForerunOrbit },
  { id: "PageWaterfallWall", categoria: "ui-entrance", ficha: "page-waterfall-wall", duracion: PAGE_WATERFALL_WALL_DURATION, componente: PageWaterfallWall },
  { id: "ProductCardProgressiveAssemble", categoria: "ui-entrance", ficha: "product-card-progressive-assemble", duracion: PRODUCT_CARD_PROGRESSIVE_ASSEMBLE_DURATION, componente: ProductCardProgressiveAssemble },
  { id: "RadialWave", categoria: "ui-entrance", ficha: "radial-wave", duracion: RADIAL_WAVE_DURATION, componente: RadialWave },
  { id: "ResearchCardStackScroll", categoria: "ui-entrance", ficha: "research-card-stack-scroll", duracion: RESEARCH_CARD_STACK_SCROLL_DURATION, componente: ResearchCardStackScroll },
  { id: "RowEmbed", categoria: "ui-entrance", ficha: "row-embed", duracion: ROW_EMBED_DURATION, componente: RowEmbed },
  { id: "ValueStaggerGradient", categoria: "ui-entrance", ficha: "value-stagger-gradient", duracion: VALUE_STAGGER_GRADIENT_DURATION, componente: ValueStaggerGradient },
  { id: "BentoLightUp", categoria: "ui-entrance", ficha: "wall-reveal-moves", duracion: BENTO_LIGHT_UP_DURATION, componente: BentoLightUp },
  { id: "WireframeDrawOn", categoria: "ui-entrance", ficha: "wall-reveal-moves", duracion: WIREFRAME_DRAW_ON_DURATION, componente: WireframeDrawOn },
];
