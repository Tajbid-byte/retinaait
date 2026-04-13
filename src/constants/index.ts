import type { GradeInfo, ModelInfo, PipelinePhase, ArchBlock } from '../types';

export const API_BASE = 'https://retinaai-backend.onrender.com';

export const GRADES: GradeInfo[] = [
  { grade: 0, name: 'No DR', tag: 'NORMAL', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.08)', borderColor: 'rgba(16, 185, 129, 0.25)' },
  { grade: 1, name: 'Mild', tag: 'NPDR', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.08)', borderColor: 'rgba(245, 158, 11, 0.25)' },
  { grade: 2, name: 'Moderate', tag: 'NPDR', color: '#f97316', bgColor: 'rgba(249, 115, 22, 0.08)', borderColor: 'rgba(249, 115, 22, 0.25)' },
  { grade: 3, name: 'Severe', tag: 'NPDR', color: '#f43f5e', bgColor: 'rgba(244, 63, 94, 0.08)', borderColor: 'rgba(244, 63, 94, 0.25)' },
  { grade: 4, name: 'Proliferative', tag: 'PDR', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.08)', borderColor: 'rgba(139, 92, 246, 0.25)' },
];

export const GRADE_COLORS = ['#10b981', '#f59e0b', '#f97316', '#f43f5e', '#8b5cf6'];
export const GRADE_NAMES = ['No DR', 'Mild NPDR', 'Moderate NPDR', 'Severe NPDR', 'Proliferative DR'];

export const MODEL_NAMES = ['EfficientNetV2M', 'InceptionResNetV2', 'Xception', 'EfficientNetB3', 'DenseNet169'];

export const MODELS: ModelInfo[] = [
  { name: 'DenseNet121', icon: '🔷', type: 'Dense Connections', description: 'DenseNet121 uses dense connections where every layer receives feature maps from all preceding layers. ~8M parameters with strong feature reuse — efficient for DR pathology representation.' },
  { name: 'DenseNet169', icon: '🔶', type: 'Dense Connections', description: 'DenseNet169 deepens the dense connectivity pattern to 169 layers. Increased depth captures subtler retinal pathology textures at moderate computational cost.' },
  { name: 'ResNet50', icon: '⬡', type: 'Residual Blocks', description: 'ResNet50 pioneered residual skip connections to solve vanishing gradients in 50-layer networks. Strong baseline though benefits less from medical transfer learning than modern architectures.' },
  { name: 'InceptionResNetV2', icon: '✦', type: 'Inception + Residual', description: 'InceptionResNetV2 merges multi-scale Inception modules with residual shortcuts — yielding very high representational capacity. Consistently top-3 for DR grading tasks.' },
  { name: 'InceptionV3', icon: '◈', type: 'Inception Modules', description: 'InceptionV3 applies factorized convolutions across 48 layers. Multi-scale detection is ideal for identifying DR pathologies at varying spatial scales.' },
  { name: 'EfficientNetV2M', icon: '⬢', type: 'Compound Scaling', description: 'EfficientNetV2M is the best-performing individual model. Neural architecture search determines optimal depth×width×resolution scaling. Fused-MBConv blocks deliver superior accuracy with faster convergence.' },
  { name: 'EfficientNetB3', icon: '◆', type: 'Compound Scaling', description: 'EfficientNetB3 balances accuracy and efficiency via compound scaling. Depthwise separable convolutions reduce parameters while maintaining strong DR feature extraction.' },
  { name: 'Xception', icon: '✧', type: 'Depthwise Separable', description: 'Xception applies depthwise separable convolutions in extreme fashion — fully independent channel-wise and spatial operations. Highly effective for fine-grained texture discrimination in DR grading.' },
];

export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    number: '01',
    title: 'Data Preparation',
    color: 'accent',
    steps: [
      { name: 'Data Acquisition', description: 'APTOS 2019 fundus images from Vision-Star cameras across multiple Indian ophthalmology clinics.' },
      { name: 'EDA & Visualisation', description: 'Class distribution analysis, image quality profiling, and feature visualization before modeling.' },
      { name: 'Class Imbalance Handling', description: 'SMOTE augmentation and class-weighted loss to address severe inter-grade imbalance.' },
      { name: 'Preprocessing', description: 'Ben Graham preprocessing, CLAHE contrast enhancement, Gaussian blur and normalization to 224×224.' },
    ],
  },
  {
    number: '02',
    title: 'Model Training Pipeline',
    color: 'blue',
    steps: [
      { name: 'K-Fold Cross Validation', description: '2-Fold, 4-Fold, and 6-Fold configurations to rigorously evaluate generalization performance.' },
      { name: 'Transfer Learning', description: '8 ImageNet-pretrained CNN architectures fine-tuned with frozen base layers and custom classification heads.' },
      { name: 'Feature Extraction', description: 'GlobalAveragePooling2D compresses spatial feature maps into compact 1×1×F representations.' },
      { name: 'Head Training', description: 'Dense(1024, ReLU) → Dropout(0.5) → Dense(5, Softmax) custom classification head per backbone.' },
    ],
  },
  {
    number: '03',
    title: 'Finalization & XAI Analysis',
    color: 'purple',
    steps: [
      { name: 'Model Evaluation', description: 'Accuracy, Precision, F1-Score, Recall and Confusion Matrix across all models and folds.' },
      { name: 'Top-N Selection', description: 'Best-performing models ranked by weighted F1-score; top candidates selected for stacking ensemble.' },
      { name: 'CNN–CatBoost Stacking', description: 'Softmax probability meta-features fed into CatBoost gradient boosting meta-learner.' },
      { name: 'LIME XAI', description: 'Superpixel-level explanation maps for individual predictions enabling clinical transparency.' },
    ],
  },
];

export const ARCH_BLOCKS: ArchBlock[] = [
  { label: 'INPUT', sublabel: '224×224×3', variant: 'input' },
  { label: 'PRETRAINED BASE', sublabel: 'ImageNet Weights', variant: 'pretrained' },
  { label: 'FEATURE MAPS', sublabel: 'H×W×F', variant: 'feature' },
  { label: 'GlobalAvgPool2D', sublabel: '1×1×F', variant: 'feature' },
  { label: 'Dropout (0.5)', sublabel: 'Regularization', variant: 'dropout' },
  { label: 'Dense 1024', sublabel: 'ReLU', variant: 'dense' },
  { label: 'Dropout (0.5)', sublabel: 'Regularization', variant: 'dropout' },
  { label: 'Dense 5 → CatBoost', sublabel: 'Softmax → Meta-learner', variant: 'output' },
];

export const RESULTS_6FOLD = [
  { model: 'EfficientNetV2M', accuracy: 91.2, precision: 90.4, f1: 91.0, recall: 90.8, tag: 'TOP', highlight: true },
  { model: 'InceptionResNetV2', accuracy: 89.3, precision: 88.7, f1: 89.1, recall: 88.5, tag: 'GOOD', highlight: false },
  { model: 'Xception', accuracy: 88.1, precision: 87.5, f1: 87.8, recall: 88.0, tag: 'GOOD', highlight: false },
  { model: 'EfficientNetB3', accuracy: 87.4, precision: 86.9, f1: 87.2, recall: 87.1, tag: '', highlight: false },
  { model: 'DenseNet169', accuracy: 86.6, precision: 85.8, f1: 86.3, recall: 86.5, tag: '', highlight: false },
  { model: 'DenseNet121', accuracy: 85.9, precision: 85.2, f1: 85.6, recall: 85.7, tag: '', highlight: false },
  { model: 'InceptionV3', accuracy: 84.7, precision: 84.0, f1: 84.3, recall: 84.4, tag: '', highlight: false },
  { model: 'ResNet50', accuracy: 82.3, precision: 81.7, f1: 82.0, recall: 82.1, tag: '', highlight: false },
];

export const RESULTS_4FOLD = [
  { model: 'EfficientNetV2M', accuracy: 90.1, precision: 89.3, f1: 89.8, recall: 89.7, tag: 'TOP', highlight: true },
  { model: 'Xception', accuracy: 87.8, precision: 87.1, f1: 87.4, recall: 87.6, tag: 'GOOD', highlight: false },
  { model: 'InceptionResNetV2', accuracy: 87.2, precision: 86.5, f1: 86.8, recall: 87.0, tag: 'GOOD', highlight: false },
  { model: 'EfficientNetB3', accuracy: 85.9, precision: 85.2, f1: 85.5, recall: 85.8, tag: '', highlight: false },
];

export const RESULTS_ENSEMBLE = [
  { model: 'CNN–CatBoost Stack', accuracy: 94.1, precision: 93.6, f1: 93.8, recall: 94.0, tag: 'BEST', highlight: true },
  { model: 'CNN Voting Ensemble', accuracy: 92.4, precision: 91.8, f1: 92.1, recall: 92.3, tag: 'GOOD', highlight: false },
  { model: 'EfficientNetV2M Solo', accuracy: 91.2, precision: 90.4, f1: 91.0, recall: 90.8, tag: '', highlight: false },
];
