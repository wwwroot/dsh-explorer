window.__ModuleLoader__.load({
  id: "dsh-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

"use strict";var qn=Object.create;var xt=Object.defineProperty;var Zn=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Xn=Object.getPrototypeOf,Jn=Object.prototype.hasOwnProperty;var Yn=(e,t)=>{for(var o in t)xt(e,o,{get:t[o],enumerable:!0})},rn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of _n(t))!Jn.call(e,i)&&i!==o&&xt(e,i,{get:()=>t[i],enumerable:!(n=Zn(t,i))||n.enumerable});return e};var Qn=(e,t,o)=>(o=e!=null?qn(Xn(e)):{},rn(t||!e||!e.__esModule?xt(o,"default",{value:e,enumerable:!0}):o,e)),eo=e=>rn(xt({},"__esModule",{value:!0}),e);var xo={};Yn(xo,{apply:()=>go,inject:()=>po});module.exports=eo(xo);var tt=require("react");var v=require("react");var to=`.dsh-exp-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background-color: var(--dsh-bg-base, #181818);
  color: var(--dsh-fg-base, #cccccc);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  font-size: var(--dsh-font-size, 13px);
  user-select: none;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}

.dsh-exp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  min-height: 38px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsh-fg-muted, #858585);
  border-bottom: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.08));
  flex-shrink: 0;
  gap: 8px;
}

.dsh-exp-headerTitle {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  color: var(--dsh-fg-base, #cccccc);
  letter-spacing: normal;
}

.dsh-exp-headerActions {
  display: flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.dsh-exp-iconBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.15s cubic-bezier(0.2, 0, 0, 1), background-color 0.15s cubic-bezier(0.2, 0, 0, 1), transform 0.12s ease;
}

.dsh-exp-iconBtn:hover {
  opacity: 1;
  background-color: var(--dsh-bg-hover, rgba(255, 255, 255, 0.1));
}

.dsh-exp-iconBtn:active {
  transform: scale(0.92);
}

.dsh-exp-iconBtnActive {
  background-color: var(--dsh-bg-active, rgba(255, 255, 255, 0.15));
  opacity: 1;
}

.dsh-exp-searchBar {
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.06));
  background-color: var(--dsh-bg-subtle, rgba(0, 0, 0, 0.15));
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  animation: searchSlide 0.16s cubic-bezier(0, 0, 0.2, 1);
}

@keyframes searchSlide {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dsh-exp-searchInput {
  flex: 1;
  background: var(--dsh-input-bg, rgba(255, 255, 255, 0.06));
  border: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.12));
  border-radius: 4px;
  color: inherit;
  padding: 4px 8px;
  font-size: 12px;
  outline: none;
  transition: border-color 0.15s ease;
}

.dsh-exp-searchInput:focus {
  border-color: #007fd4;
}

.dsh-exp-clearSearchBtn {
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
  opacity: 0.6;
  font-size: 11px;
  transition: opacity 0.12s ease;
}

.dsh-exp-clearSearchBtn:hover {
  opacity: 1;
}

.dsh-exp-searchSpinner {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: #007fd4;
  border-radius: 50%;
  animation: searchSpin 0.6s linear infinite;
  flex-shrink: 0;
}

@keyframes searchSpin {
  to {
    transform: rotate(360deg);
  }
}

.dsh-exp-matchCountBadge {
  font-size: 11px;
  opacity: 0.7;
  background: var(--dsh-badge-bg, rgba(255, 255, 255, 0.08));
  border-radius: 3px;
  padding: 1px 6px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dsh-exp-treeBody {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px 0;
  outline: none;
}

.dsh-exp-row {
  display: flex;
  align-items: center;
  height: var(--dsh-row-height, 24px);
  line-height: var(--dsh-row-height, 24px);
  padding-right: 8px;
  cursor: pointer;
  position: relative;
  transition: background-color 0.12s cubic-bezier(0.2, 0, 0, 1);
}

.dsh-exp-row:hover {
  background-color: var(--dsh-row-hover, rgba(255, 255, 255, 0.05));
}

.dsh-exp-rowSelected {
  background-color: var(--dsh-row-selected, rgba(0, 122, 204, 0.25)) !important;
}

.dsh-exp-rowFocused {
  outline: 1px solid #007fd4;
  outline-offset: -1px;
}

.dsh-exp-indentGuide {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: rgba(255, 255, 255, 0.06);
}

.dsh-exp-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--dsh-icon-size, 16px);
  height: var(--dsh-icon-size, 16px);
  margin-right: 2px;
  color: inherit;
  opacity: 0.6;
  transition: transform 0.22s cubic-bezier(0.2, 0, 0, 1), opacity 0.15s ease;
  flex-shrink: 0;
  will-change: transform;
}

.dsh-exp-chevronExpanded {
  transform: rotate(90deg);
}

.dsh-exp-chevronHidden {
  visibility: hidden;
}

/* Motion Collapse: CSS Grid animation for silky smooth folder expanding & collapsing */
.dsh-exp-folderGroup {
  display: flex;
  flex-direction: column;
}

.dsh-exp-folderChildren {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.22s cubic-bezier(0.2, 0, 0, 1), opacity 0.18s ease;
  opacity: 0;
  overflow: hidden;
  will-change: grid-template-rows, opacity;
}

.dsh-exp-folderChildrenOpen {
  grid-template-rows: 1fr;
  opacity: 1;
}

.dsh-exp-folderChildrenClosed {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}

.dsh-exp-folderChildrenInner {
  overflow: hidden;
  min-height: 0;
}

.dsh-exp-iconWrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--dsh-icon-size, 18px);
  height: var(--dsh-icon-size, 18px);
  margin-right: 6px;
  flex-shrink: 0;
}

.dsh-exp-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--dsh-font-size, 13px);
}

.dsh-exp-labelDimmed {
  opacity: 0.5;
}

.dsh-exp-gitBadge {
  font-size: 10px;
  font-weight: 700;
  margin-left: auto;
  margin-right: 4px;
  padding: 1px 5px;
  border-radius: 3px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  letter-spacing: 0.04em;
}

.dsh-exp-gitModified {
  color: #e2c08d !important;
}

.dsh-exp-gitUntracked {
  color: #73c991 !important;
}

.dsh-exp-gitDeleted {
  color: #e5534b !important;
}

.dsh-exp-gitBadge.dsh-exp-gitModified {
  background-color: rgba(226, 192, 141, 0.18);
}

.dsh-exp-gitBadge.dsh-exp-gitUntracked {
  background-color: rgba(115, 201, 145, 0.18);
}

.dsh-exp-gitBadge.dsh-exp-gitDeleted {
  background-color: rgba(229, 83, 75, 0.18);
}

.dsh-exp-hoverActions {
  display: none;
  align-items: center;
  gap: 2px;
  margin-left: 4px;
  flex-shrink: 0;
  animation: actionsFadeIn 0.12s ease;
}

@keyframes actionsFadeIn {
  from {
    opacity: 0;
    transform: translateX(4px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.dsh-exp-row:hover .dsh-exp-hoverActions {
  display: flex;
}

.dsh-exp-actionBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 3px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.7;
  padding: 0;
  transition: opacity 0.12s ease, background-color 0.12s ease, transform 0.12s ease;
}

.dsh-exp-actionBtn:hover {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.15);
  transform: scale(1.08);
}

.dsh-exp-actionBtn:active {
  transform: scale(0.92);
}

.dsh-exp-inlineInput {
  flex: 1;
  background: var(--dsh-input-bg, #252526);
  border: 1px solid #007fd4;
  border-radius: 2px;
  color: inherit;
  padding: 1px 4px;
  font-size: 12px;
  outline: none;
  height: 20px;
}

.dsh-exp-contextMenu {
  position: fixed;
  background: var(--dsh-menu-bg, #252526);
  border: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.1));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  border-radius: 6px;
  padding: 4px 0;
  z-index: 10000;
  min-width: 180px;
  font-size: 12px;
  color: var(--dsh-fg-base, #cccccc);
  animation: contextMenuPop 0.12s cubic-bezier(0, 0, 0.2, 1);
  transform-origin: top left;
}

@keyframes contextMenuPop {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(-4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.dsh-exp-menuItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 12px;
  cursor: pointer;
  transition: background-color 0.1s ease;
}

.dsh-exp-menuItem:hover {
  background-color: var(--dsh-menu-hover, #094771);
  color: #ffffff;
}

.dsh-exp-menuDivider {
  height: 1px;
  background-color: var(--dsh-border, rgba(255, 255, 255, 0.08));
  margin: 4px 0;
}

.dsh-exp-menuShortcut {
  font-size: 10px;
  opacity: 0.6;
  margin-left: 16px;
}

.dsh-exp-emptyState {
  padding: 24px 16px;
  text-align: center;
  opacity: 0.6;
  font-size: 12px;
}

/* Motion disable override */
.dsh-exp-noMotion,
.dsh-exp-noMotion * {
  transition: none !important;
  animation: none !important;
}

.dsh-exp-noMotion .dsh-exp-chevron,
.dsh-exp-noMotion .dsh-exp-folderChildren,
.dsh-exp-noMotion .dsh-exp-actionBtn,
.dsh-exp-noMotion .dsh-exp-hoverActions,
.dsh-exp-noMotion .dsh-exp-optionsPopover,
.dsh-exp-noMotion .dsh-exp-contextMenu {
  transition: none !important;
  animation: none !important;
}

/* Options Popover */
.dsh-exp-optionsPopover {
  position: absolute;
  top: 36px;
  right: 8px;
  width: 280px;
  max-width: calc(100% - 16px);
  max-height: calc(100% - 48px);
  background-color: var(--dsh-bg-elevated, #202020);
  border: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.14));
  border-radius: 6px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 2px 8px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  overflow: hidden;
  animation: popoverFadeIn 0.15s cubic-bezier(0, 0, 0.2, 1);
}

@keyframes popoverFadeIn {
  from {
    opacity: 0;
    transform: translateY(-6px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.dsh-exp-optionsHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background-color: rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.08));
}

.dsh-exp-optionsHeaderTitle {
  display: flex;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--dsh-fg-muted, #999999);
}

.dsh-exp-optionsIconBtn {
  background: transparent;
  border: none;
  color: inherit;
  opacity: 0.7;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  border-radius: 3px;
  transition: opacity 0.15s ease, background-color 0.15s ease;
}

.dsh-exp-optionsIconBtn:hover {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.1);
}

.dsh-exp-optionsBody {
  overflow-y: auto;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-exp-optionsSection {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-exp-optionsSectionTitle {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--dsh-fg-muted, #858585);
  margin-bottom: 2px;
}

.dsh-exp-optionsRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-exp-optionsLabelWrap {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-exp-optionsLabel {
  font-size: 12px;
  font-weight: 500;
  color: var(--dsh-fg-base, #cccccc);
}

.dsh-exp-optionsSubLabel {
  font-size: 10.5px;
  color: var(--dsh-fg-muted, #808080);
}

.dsh-exp-optionsBadge {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 3px;
  background-color: rgba(255, 255, 255, 0.08);
  color: var(--dsh-fg-base, #cccccc);
  font-family: monospace;
}

.dsh-exp-optionsMiniBtn {
  background: rgba(255, 255, 255, 0.08);
  border: none;
  color: inherit;
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 3px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.12s ease;
}

.dsh-exp-optionsMiniBtn:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.16);
}

.dsh-exp-optionsSlider {
  width: 100%;
  accent-color: #007fd4;
  cursor: pointer;
  margin-top: 4px;
  height: 4px;
}

.dsh-exp-segmentGroup {
  display: flex;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  padding: 2px;
  gap: 2px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.dsh-exp-segmentBtn {
  flex: 1;
  border: none;
  background: transparent;
  color: inherit;
  padding: 4px 6px;
  font-size: 11px;
  border-radius: 3px;
  cursor: pointer;
  text-align: center;
  opacity: 0.75;
  transition: all 0.15s ease;
}

.dsh-exp-segmentBtn:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.06);
}

.dsh-exp-segmentBtnActive {
  background: var(--dsh-bg-active, #007fd4) !important;
  color: #ffffff !important;
  opacity: 1;
  font-weight: 600;
}

.dsh-exp-switch {
  position: relative;
  width: 32px;
  height: 18px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.16);
  cursor: pointer;
  transition: background 0.2s ease;
  flex-shrink: 0;
}

.dsh-exp-switchActive {
  background: #007fd4;
}

.dsh-exp-switchKnob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

.dsh-exp-switchKnobActive {
  transform: translateX(14px);
}

.dsh-exp-modalOverlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1200;
  padding: 16px;
  animation: modalFadeIn 0.15s cubic-bezier(0, 0, 0.2, 1);
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.dsh-exp-modalCard {
  background-color: var(--dsh-bg-elevated, #202020);
  border: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.14));
  border-radius: 8px;
  width: 100%;
  max-width: 320px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65), 0 2px 10px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: modalCardScale 0.16s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalCardScale {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.dsh-exp-modalHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background-color: rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.08));
}

.dsh-exp-modalTitleWrap {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 600;
  color: #ff5252;
  letter-spacing: 0.02em;
}

.dsh-exp-modalBody {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12px;
  color: var(--dsh-fg-base, #cccccc);
  line-height: 1.45;
}

.dsh-exp-modalItemPreview {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background-color: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
}

.dsh-exp-modalItemInfo {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.dsh-exp-modalItemName {
  font-weight: 600;
  color: #ffffff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-exp-modalItemPath {
  font-size: 10.5px;
  color: var(--dsh-fg-muted, #858585);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-exp-modalWarning {
  font-size: 11px;
  color: #e0a443;
  line-height: 1.35;
}

.dsh-exp-modalErrorBanner {
  padding: 6px 10px;
  border-radius: 4px;
  background-color: rgba(244, 67, 54, 0.15);
  border: 1px solid rgba(244, 67, 54, 0.3);
  color: #ff8a80;
  font-size: 11.5px;
}

.dsh-exp-modalFooter {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px 14px;
  background-color: rgba(0, 0, 0, 0.2);
  border-top: 1px solid var(--dsh-border, rgba(255, 255, 255, 0.06));
}

.dsh-exp-modalBtnCancel {
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: transparent;
  color: var(--dsh-fg-base, #cccccc);
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-exp-modalBtnCancel:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.dsh-exp-modalBtnDanger {
  padding: 5px 14px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 4px;
  border: none;
  background-color: #d32f2f;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

.dsh-exp-modalBtnDanger:hover {
  background-color: #e53935;
}

.dsh-exp-modalBtnDanger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
`;if(typeof document<"u"){let e=document.getElementById("dsh-explorer-styles");e||(e=document.createElement("style"),e.id="dsh-explorer-styles",e.textContent=to,document.head.appendChild(e))}var a={folderChildrenClosed:"dsh-exp-folderChildrenClosed",folderChildrenInner:"dsh-exp-folderChildrenInner",optionsSectionTitle:"dsh-exp-optionsSectionTitle",folderChildrenOpen:"dsh-exp-folderChildrenOpen",optionsHeaderTitle:"dsh-exp-optionsHeaderTitle",optionsLabelWrap:"dsh-exp-optionsLabelWrap",segmentBtnActive:"dsh-exp-segmentBtnActive",switchKnobActive:"dsh-exp-switchKnobActive",modalItemPreview:"dsh-exp-modalItemPreview",modalErrorBanner:"dsh-exp-modalErrorBanner",matchCountBadge:"dsh-exp-matchCountBadge",chevronExpanded:"dsh-exp-chevronExpanded",optionsSubLabel:"dsh-exp-optionsSubLabel",clearSearchBtn:"dsh-exp-clearSearchBtn",folderChildren:"dsh-exp-folderChildren",optionsPopover:"dsh-exp-optionsPopover",optionsIconBtn:"dsh-exp-optionsIconBtn",optionsSection:"dsh-exp-optionsSection",optionsMiniBtn:"dsh-exp-optionsMiniBtn",modalTitleWrap:"dsh-exp-modalTitleWrap",modalBtnCancel:"dsh-exp-modalBtnCancel",modalBtnDanger:"dsh-exp-modalBtnDanger",headerActions:"dsh-exp-headerActions",iconBtnActive:"dsh-exp-iconBtnActive",searchSpinner:"dsh-exp-searchSpinner",chevronHidden:"dsh-exp-chevronHidden",optionsHeader:"dsh-exp-optionsHeader",optionsSlider:"dsh-exp-optionsSlider",modalItemInfo:"dsh-exp-modalItemInfo",modalItemName:"dsh-exp-modalItemName",modalItemPath:"dsh-exp-modalItemPath",gitUntracked:"dsh-exp-gitUntracked",hoverActions:"dsh-exp-hoverActions",menuShortcut:"dsh-exp-menuShortcut",optionsLabel:"dsh-exp-optionsLabel",optionsBadge:"dsh-exp-optionsBadge",segmentGroup:"dsh-exp-segmentGroup",switchActive:"dsh-exp-switchActive",modalOverlay:"dsh-exp-modalOverlay",modalWarning:"dsh-exp-modalWarning",headerTitle:"dsh-exp-headerTitle",searchInput:"dsh-exp-searchInput",rowSelected:"dsh-exp-rowSelected",indentGuide:"dsh-exp-indentGuide",folderGroup:"dsh-exp-folderGroup",labelDimmed:"dsh-exp-labelDimmed",gitModified:"dsh-exp-gitModified",inlineInput:"dsh-exp-inlineInput",contextMenu:"dsh-exp-contextMenu",menuDivider:"dsh-exp-menuDivider",optionsBody:"dsh-exp-optionsBody",modalHeader:"dsh-exp-modalHeader",modalFooter:"dsh-exp-modalFooter",rowFocused:"dsh-exp-rowFocused",gitDeleted:"dsh-exp-gitDeleted",emptyState:"dsh-exp-emptyState",optionsRow:"dsh-exp-optionsRow",segmentBtn:"dsh-exp-segmentBtn",switchKnob:"dsh-exp-switchKnob",container:"dsh-exp-container",searchBar:"dsh-exp-searchBar",actionBtn:"dsh-exp-actionBtn",modalCard:"dsh-exp-modalCard",modalBody:"dsh-exp-modalBody",treeBody:"dsh-exp-treeBody",iconWrap:"dsh-exp-iconWrap",gitBadge:"dsh-exp-gitBadge",menuItem:"dsh-exp-menuItem",noMotion:"dsh-exp-noMotion",iconBtn:"dsh-exp-iconBtn",chevron:"dsh-exp-chevron",header:"dsh-exp-header",switch:"dsh-exp-switch",label:"dsh-exp-label",row:"dsh-exp-row"};async function it(e,t){let o=new URLSearchParams;e&&o.set("sessionId",e),t&&o.set("dir",t);let n=await fetch(`/dsh-explorer/api/tree?${o.toString()}`);if(!n.ok){let r=await n.text().catch(()=>"");throw new Error(`HTTP ${n.status}: ${r||n.statusText}`)}let i=await n.json();if(!i.ok)throw new Error(i.message||"Failed to fetch directory");return i.listing}async function bt(e){let o=await(await fetch("/dsh-explorer/api/batch-tree",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({paths:e})})).json();if(!o.ok)throw new Error(o.message||"Failed to fetch batch trees");return o.results}async function an(e,t){let o=new URLSearchParams;typeof e=="object"&&e!==null?(e.dir&&o.set("dir",e.dir),e.sessionId&&o.set("sessionId",e.sessionId)):(e&&o.set("dir",e),t&&o.set("sessionId",t));let n=await fetch(`/dsh-explorer/api/git-status?${o.toString()}`);if(!n.ok)return{isRepo:!1,entries:[]};let i=await n.json();return i.ok?i.git:{isRepo:!1,entries:[]}}async function vt(e,t,o,n,i=250){let r=t.trim().toLowerCase();if(!r)return{query:t,matches:[],totalMatches:0,truncated:!1};let s=[],b=[e],f=new Set,u=new Set(["node_modules",".agent",".git","dist","target","build",".system_generated",".cache",".dsh",".gemini",".vscode",".idea"]),d=0,p=1500;for(;b.length>0&&s.length<i&&d<p&&!n?.aborted;){let x=b.shift();if(!f.has(x)){f.add(x);try{let E=await it(o,x);if(!E?.entries)continue;for(let c of E.entries){if(!c||c.name.startsWith("."))continue;d++;let m=e.replace(/\\/g,"/").replace(/\/+$/,""),C=c.path.replace(/\\/g,"/"),w=C.toLowerCase().startsWith(`${m.toLowerCase()}/`)?C.slice(m.length+1):c.path,M=c.name.toLowerCase(),V=w.toLowerCase();if((M.includes(r)||V.includes(r))&&(s.push({name:c.name,path:c.path,relativePath:w,isDir:c.isDir}),s.length>=i))break;c.isDir&&!u.has(c.name)&&b.push(c.path)}}catch{continue}}}return{query:t,matches:s,totalMatches:s.length,truncated:d>=p}}async function sn(e,t,o,n){let i=new URLSearchParams({dir:e,q:t});o&&i.set("sessionId",o);try{let r=await fetch(`/dsh-explorer/api/search?${i.toString()}`,{signal:n});if(r.status===404||!r.ok)return vt(e,t,o,n);let s=await r.json();return!s.ok||!s.result?vt(e,t,o,n):s.result}catch(r){if(r?.name==="AbortError")throw r;return vt(e,t,o,n)}}async function yt(e){let t=new URLSearchParams({path:e}),n=await(await fetch(`/dsh-explorer/api/read-file?${t.toString()}`)).json();if(!n.ok)throw new Error(n.message||"Failed to read file");return n.text}async function ln(e,t){let n=await(await fetch("/dsh-explorer/api/new-file",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dir:e,name:t})})).json();if(!n.ok)throw new Error(n.message||"Failed to create file");return n}async function cn(e,t){let n=await(await fetch("/dsh-explorer/api/mkdir",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dir:e,name:t})})).json();if(!n.ok)throw new Error(n.message||"Failed to create folder");return n}async function dn(e,t){let n=await(await fetch("/dsh-explorer/api/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e,newName:t})})).json();if(!n.ok)throw new Error(n.message||"Failed to rename");return n}async function pn(e){let o=await(await fetch("/dsh-explorer/api/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})})).json();if(!o.ok)throw new Error(o.message||"Failed to delete")}async function hn(e){let o=await(await fetch("/dsh-explorer/api/reveal",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})})).json().catch(()=>({ok:!1}));if(!o.ok)throw new Error(o.message||"Failed to reveal path")}var Se=require("react"),yn=require("react/jsx-runtime"),mn="dsh-explorer",Ye={"tab.title":"Explorer","tab.description":"Native workspace file explorer for DeepSeek Harness: chat referencing, editor tabs, git badges and fluid motion","header.toggle":"Explorer (File Tree)","header.search":"Search files and folders","header.newFile":"New File","header.newFolder":"New Folder","header.refresh":"Refresh","header.expandAll":"Expand All","header.collapseAll":"Collapse All","header.options":"Explorer display preferences","header.rootFallback":"EXPLORER","search.placeholder":"Search files and folders by name...","search.searching":"Searching workspace...","search.matches":"{count} matches found","search.clear":"Clear search (Esc)","menu.openTab":"Open in New Tab","menu.openTabHint":"Double-Click","menu.insertMention":"Insert Mention to Chat","menu.insertCode":"Insert Code to Chat","menu.insertCodeHint":"Alt+Drop","menu.reveal":"Reveal in File Explorer","menu.newFile":"New File...","menu.newFolder":"New Folder...","menu.search":"Search Files...","menu.expandAll":"Expand All","menu.collapseAll":"Collapse All","menu.refresh":"Refresh","menu.options":"Display Preferences...","menu.rename":"Rename...","menu.delete":"Delete","options.title":"EXPLORER OPTIONS","options.reset":"Reset to defaults","options.close":"Close","options.scaleDensity":"Scale & Density","options.density.compact":"Compact","options.density.normal":"Normal","options.density.relaxed":"Relaxed","options.zoom":"Zoom Scale","options.zoomHint":"Resize tree text and icons","options.zoomReset":"Reset scale to 100%","options.motion":"Motion & Transitions","options.motionSmooth":"Smooth Animations","options.motionSmoothHint":"Fluid folder collapse & icon turns","options.workspace":"Workspace View","options.hidden":"Show Hidden Files","options.hiddenHint":"Include dotfiles and config directories","options.git":"Git Status Indicators","options.gitHint":"Highlight modified & untracked files","options.compact":"Compact Folders","options.compactHint":"Chain single-child directory paths","options.interaction":"Interaction","options.clickBehavior":"File Click Behavior","options.clickBehaviorHint":"Direct action when clicking a file","options.clickSelect":"Select / Focus","options.clickMention":"Insert @Mention","delete.title.file":"Delete File","delete.title.dir":"Delete Folder","delete.confirm.file":"Are you sure you want to permanently delete this file?","delete.confirm.dir":"Are you sure you want to permanently delete this directory?","delete.warning":"Warning: All nested files and subdirectories inside this folder will be permanently removed.","delete.failed":"Failed to delete","delete.deleting":"Deleting...","delete.cancel":"Cancel","delete.confirm":"Delete","view.emptyFolder":"Empty folder","view.empty":"Empty directory","view.hiddenOnly":"Only hidden files present (enable in options)","view.noMatches":'No files matching "{query}"',"view.error":"Error: {message}","view.searching":"Searching workspace files...","view.failedConnect":"Failed to connect to file service","view.failedLoad":"Failed to load directory","view.revealFailed":"Could not reveal this path","input.folderName":"Folder name...","input.fileName":"File name...","row.mention":"Mention in Chat (@)","row.copyRelative":"Copy Relative Path","row.rename":"Rename (F2)","drag.mention":"Drop at cursor to mention","drag.snippet":"Hold <b>Alt</b> or <b>Shift</b> to embed code snippet","error.title":"Explorer encountered an error","error.unknown":"Unknown render exception","error.reload":"Reload Explorer"},no={"tab.title":"\u8D44\u6E90\u7BA1\u7406\u5668","tab.description":"\u9762\u5411 DeepSeek Harness \u7684\u539F\u751F\u5DE5\u4F5C\u533A\u6587\u4EF6\u6D4F\u89C8\u5668\uFF1A\u5BF9\u8BDD\u5F15\u7528\u3001\u7F16\u8F91\u5668\u6807\u7B7E\u9875\u3001Git \u72B6\u6001\u6807\u8BB0\u4E0E\u6D41\u7545\u52A8\u6548","header.toggle":"\u8D44\u6E90\u7BA1\u7406\u5668\uFF08\u6587\u4EF6\u6811\uFF09","header.search":"\u641C\u7D22\u6587\u4EF6\u548C\u6587\u4EF6\u5939","header.newFile":"\u65B0\u5EFA\u6587\u4EF6","header.newFolder":"\u65B0\u5EFA\u6587\u4EF6\u5939","header.refresh":"\u5237\u65B0","header.expandAll":"\u5168\u90E8\u5C55\u5F00","header.collapseAll":"\u5168\u90E8\u6298\u53E0","header.options":"\u8D44\u6E90\u7BA1\u7406\u5668\u663E\u793A\u8BBE\u7F6E","header.rootFallback":"\u8D44\u6E90\u7BA1\u7406\u5668","search.placeholder":"\u6309\u540D\u79F0\u641C\u7D22\u6587\u4EF6\u548C\u6587\u4EF6\u5939\u2026","search.searching":"\u6B63\u5728\u641C\u7D22\u5DE5\u4F5C\u533A\u2026","search.matches":"\u627E\u5230 {count} \u4E2A\u5339\u914D\u9879","search.clear":"\u6E05\u9664\u641C\u7D22\uFF08Esc\uFF09","menu.openTab":"\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00","menu.openTabHint":"\u53CC\u51FB","menu.insertMention":"\u63D2\u5165\u5BF9\u8BDD\u5F15\u7528","menu.insertCode":"\u63D2\u5165\u4EE3\u7801\u5230\u5BF9\u8BDD","menu.insertCodeHint":"Alt+\u62D6\u653E","menu.reveal":"\u5728\u6587\u4EF6\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u663E\u793A","menu.newFile":"\u65B0\u5EFA\u6587\u4EF6\u2026","menu.newFolder":"\u65B0\u5EFA\u6587\u4EF6\u5939\u2026","menu.search":"\u641C\u7D22\u6587\u4EF6\u2026","menu.expandAll":"\u5168\u90E8\u5C55\u5F00","menu.collapseAll":"\u5168\u90E8\u6298\u53E0","menu.refresh":"\u5237\u65B0","menu.options":"\u663E\u793A\u8BBE\u7F6E\u2026","menu.rename":"\u91CD\u547D\u540D\u2026","menu.delete":"\u5220\u9664","options.title":"\u8D44\u6E90\u7BA1\u7406\u5668\u9009\u9879","options.reset":"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E","options.close":"\u5173\u95ED","options.scaleDensity":"\u7F29\u653E\u4E0E\u5BC6\u5EA6","options.density.compact":"\u7D27\u51D1","options.density.normal":"\u6807\u51C6","options.density.relaxed":"\u5BBD\u677E","options.zoom":"\u7F29\u653E\u6BD4\u4F8B","options.zoomHint":"\u8C03\u6574\u6587\u4EF6\u6811\u6587\u5B57\u4E0E\u56FE\u6807\u5927\u5C0F","options.zoomReset":"\u6062\u590D 100% \u7F29\u653E","options.motion":"\u52A8\u6548\u4E0E\u8FC7\u6E21","options.motionSmooth":"\u5E73\u6ED1\u52A8\u753B","options.motionSmoothHint":"\u6D41\u7545\u7684\u6587\u4EF6\u5939\u5C55\u5F00\u4E0E\u56FE\u6807\u65CB\u8F6C","options.workspace":"\u5DE5\u4F5C\u533A\u89C6\u56FE","options.hidden":"\u663E\u793A\u9690\u85CF\u6587\u4EF6","options.hiddenHint":"\u5305\u542B\u70B9\u6587\u4EF6\u4E0E\u914D\u7F6E\u76EE\u5F55","options.git":"Git \u72B6\u6001\u6807\u8BB0","options.gitHint":"\u9AD8\u4EAE\u5DF2\u4FEE\u6539\u4E0E\u672A\u8DDF\u8E2A\u7684\u6587\u4EF6","options.compact":"\u6298\u53E0\u5355\u5C42\u6587\u4EF6\u5939","options.compactHint":"\u5C06\u53EA\u6709\u4E00\u4E2A\u5B50\u76EE\u5F55\u7684\u8DEF\u5F84\u4E32\u8054\u663E\u793A","options.interaction":"\u4EA4\u4E92","options.clickBehavior":"\u6587\u4EF6\u5355\u51FB\u884C\u4E3A","options.clickBehaviorHint":"\u5355\u51FB\u6587\u4EF6\u65F6\u6267\u884C\u7684\u64CD\u4F5C","options.clickSelect":"\u9009\u4E2D / \u805A\u7126","options.clickMention":"\u63D2\u5165 @\u5F15\u7528","delete.title.file":"\u5220\u9664\u6587\u4EF6","delete.title.dir":"\u5220\u9664\u6587\u4EF6\u5939","delete.confirm.file":"\u786E\u5B9A\u8981\u6C38\u4E45\u5220\u9664\u6B64\u6587\u4EF6\u5417\uFF1F","delete.confirm.dir":"\u786E\u5B9A\u8981\u6C38\u4E45\u5220\u9664\u6B64\u6587\u4EF6\u5939\u5417\uFF1F","delete.warning":"\u8B66\u544A\uFF1A\u8BE5\u6587\u4EF6\u5939\u5185\u7684\u6240\u6709\u6587\u4EF6\u4E0E\u5B50\u6587\u4EF6\u5939\u90FD\u5C06\u88AB\u6C38\u4E45\u5220\u9664\u3002","delete.failed":"\u5220\u9664\u5931\u8D25","delete.deleting":"\u6B63\u5728\u5220\u9664\u2026","delete.cancel":"\u53D6\u6D88","delete.confirm":"\u5220\u9664","view.emptyFolder":"\u7A7A\u6587\u4EF6\u5939","view.empty":"\u7A7A\u76EE\u5F55","view.hiddenOnly":"\u4EC5\u6709\u9690\u85CF\u6587\u4EF6\uFF08\u53EF\u5728\u9009\u9879\u4E2D\u5F00\u542F\u663E\u793A\uFF09","view.noMatches":"\u6CA1\u6709\u5339\u914D\u201C{query}\u201D\u7684\u6587\u4EF6","view.error":"\u9519\u8BEF\uFF1A{message}","view.searching":"\u6B63\u5728\u641C\u7D22\u5DE5\u4F5C\u533A\u6587\u4EF6\u2026","view.failedConnect":"\u65E0\u6CD5\u8FDE\u63A5\u5230\u6587\u4EF6\u670D\u52A1","view.failedLoad":"\u65E0\u6CD5\u52A0\u8F7D\u76EE\u5F55","view.revealFailed":"\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u8DEF\u5F84","input.folderName":"\u6587\u4EF6\u5939\u540D\u79F0\u2026","input.fileName":"\u6587\u4EF6\u540D\u79F0\u2026","row.mention":"\u5728\u5BF9\u8BDD\u4E2D\u5F15\u7528 (@)","row.copyRelative":"\u590D\u5236\u76F8\u5BF9\u8DEF\u5F84","row.rename":"\u91CD\u547D\u540D (F2)","drag.mention":"\u62D6\u5230\u5149\u6807\u5904\u4EE5\u5F15\u7528","drag.snippet":"\u6309\u4F4F <b>Alt</b> \u6216 <b>Shift</b> \u53EF\u5D4C\u5165\u4EE3\u7801\u7247\u6BB5","error.title":"\u8D44\u6E90\u7BA1\u7406\u5668\u53D1\u751F\u9519\u8BEF","error.unknown":"\u672A\u77E5\u7684\u6E32\u67D3\u5F02\u5E38","error.reload":"\u91CD\u65B0\u52A0\u8F7D\u8D44\u6E90\u7BA1\u7406\u5668"},gn={en:Ye,zh:no};function wt(e){if(!e)return null;try{let t=e.locale;if(t&&typeof t=="object")return t}catch{}try{let t=typeof e.get=="function"?e.get("locale"):null;if(t&&typeof t=="object")return t}catch{}return null}function oo(e){if(!e)return null;try{let t=e.getLocale?.()??e.getSnapshot?.();if(typeof t=="string"&&t)return t;if(t&&typeof t=="object"){let o=t;for(let n of["locale","id","current","language","lang"]){let i=o[n];if(typeof i=="string"&&i)return i}}}catch{}return null}function un(e){let t=oo(wt(e));if(t)return t;try{let o=document?.documentElement?.lang;if(o)return o}catch{}try{let o=navigator.language;if(o)return o}catch{}return"en"}function fn(e){let t=String(e??"").toLowerCase();if(!t)return Ye;let o=t.split(/[-_]/)[0]??"";return gn[o]??Ye}function It(e,t){if(!t)return e;let o=e;for(let[n,i]of Object.entries(t)){let r=String(i);o=o.split(`{${n}}`).join(r),o=o.split(`{{${n}}}`).join(r)}return o}function We(e){let t=wt(e);if(t?.bind)try{let o=t.bind(mn);if(typeof o=="function")return(n,i)=>{let r="";try{r=String(o(n,i)??"")}catch{}return(!r||r===n)&&(r=fn(un(e))[n]??Ye[n]??String(n)),It(r,i)}}catch{}return(o,n)=>{let r=fn(un(e))[o]??Ye[o]??String(o);return It(r,n)}}function xn(e){let t=wt(e);if(!t?.register)return()=>{};try{let o=t.register(mn,gn);return typeof o=="function"?o:()=>{}}catch(o){return console.warn("[dsh-explorer] locale registration failed:",o),()=>{}}}function Ct(e){let[t,o]=(0,Se.useReducer)(n=>n+1,0);return(0,Se.useEffect)(()=>{let n=wt(e);if(!n?.subscribe)return;let i;try{i=n.subscribe(()=>o())}catch{return}return()=>{try{typeof i=="function"&&i()}catch{}}},[e]),(0,Se.useMemo)(()=>We(e),[e,t])}var ro=(e,t)=>It(Ye[e]??String(e),t),vn=(0,Se.createContext)(ro),bn=({ctx:e,children:t})=>{let o=Ct(e);return(0,yn.jsx)(vn.Provider,{value:o,children:t})};function Z(){return(0,Se.useContext)(vn)}var I=require("react/jsx-runtime"),wn=({title:e,searchOpen:t,optionsOpen:o,onToggleSearch:n,onToggleOptions:i,onNewFile:r,onNewFolder:s,onRefresh:b,onExpandAll:f,onCollapseAll:u})=>{let d=Z();return(0,I.jsxs)("div",{className:a.header,children:[(0,I.jsx)("span",{className:a.headerTitle,title:e,children:e}),(0,I.jsxs)("div",{className:a.headerActions,children:[(0,I.jsx)("button",{className:`${a.iconBtn} ${t?a.iconBtnActive:""}`,title:d("header.search"),onClick:n,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"})})}),(0,I.jsx)("button",{className:a.iconBtn,title:d("header.newFile"),onClick:r,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M9 1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6L9 1zm0 1.5L12.5 6H9V2.5zM8 8.5V11h1V8.5h2.5v-1H9V5H8v2.5H5.5v1H8z"})})}),(0,I.jsx)("button",{className:a.iconBtn,title:d("header.newFolder"),onClick:s,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M7 2l2 2h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5zm2.5 6.5H8V6H7v2.5H4.5v1H7V12h1V9.5h2.5v-1z"})})}),(0,I.jsx)("button",{className:a.iconBtn,title:d("header.refresh"),onClick:b,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M13.65 2.35A7.958 7.958 0 0 0 8 0a8 8 0 1 0 8 8h-2a6 6 0 1 1-1.76-4.24l-2.24 2.24H16V0l-2.35 2.35z"})})}),(0,I.jsx)("button",{className:a.iconBtn,title:d("header.expandAll"),onClick:f,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M4.646 5.854a.5.5 0 0 1 0-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8 3.207 5.354 5.854a.5.5 0 0 1-.708 0zm0 4.292a.5.5 0 0 0 0 .708l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8 12.793l-2.646-2.647a.5.5 0 0 0-.708 0z"})})}),(0,I.jsx)("button",{className:a.iconBtn,title:d("header.collapseAll"),onClick:u,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M4.646 2.854a.5.5 0 0 0 0 .708l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8 5.293 5.354 2.854a.5.5 0 0 0-.708 0zm0 10.292a.5.5 0 0 1 0-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8 10.707l-2.646 2.647a.5.5 0 0 1-.708 0z"})})}),(0,I.jsx)("button",{className:`${a.iconBtn} ${o?a.iconBtnActive:""}`,title:d("header.options"),onClick:i,children:(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,I.jsx)("path",{d:"M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872l-.1-.34zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z"})})})]})]})};var St=require("react");var Ke=require("react/jsx-runtime"),Cn=({value:e,loading:t=!1,matchCount:o=null,onChange:n,onClose:i})=>{let r=(0,St.useRef)(null),s=Z();(0,St.useEffect)(()=>{r.current?.focus()},[]);let b=f=>{f.key==="Escape"&&i()};return(0,Ke.jsxs)("div",{className:a.searchBar,children:[(0,Ke.jsx)("input",{ref:r,type:"text",className:a.searchInput,placeholder:s("search.placeholder"),value:e,onChange:f=>n(f.target.value),onKeyDown:b}),t&&(0,Ke.jsx)("div",{className:a.searchSpinner,title:s("search.searching")}),!t&&o!==null&&e.trim()!==""&&(0,Ke.jsx)("span",{className:a.matchCountBadge,title:s("search.matches",{count:o}),children:o}),e&&(0,Ke.jsx)("button",{className:a.clearSearchBtn,title:s("search.clear"),onClick:()=>n(""),children:"\u2715"})]})};var Et=require("react");var T=require("react/jsx-runtime"),Sn=({x:e,y:t,entry:o,relativePath:n,onClose:i,onOpenFile:r,onInsertReference:s,onInsertSnippet:b,onReveal:f,onNewFile:u,onNewFolder:d,onRename:p,onDelete:x})=>{let E=(0,Et.useRef)(null),c=Z();(0,Et.useEffect)(()=>{let w=V=>{E.current&&!E.current.contains(V.target)&&i()},M=V=>{V.key==="Escape"&&i()};return window.addEventListener("mousedown",w),window.addEventListener("keydown",M),()=>{window.removeEventListener("mousedown",w),window.removeEventListener("keydown",M)}},[i]);let m=Math.min(t,Math.max(8,window.innerHeight-320)),C=Math.min(e,Math.max(8,window.innerWidth-220));return(0,T.jsxs)("div",{ref:E,className:a.contextMenu,style:{top:m,left:C},title:n,children:[!o.isDir&&r&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("div",{className:a.menuItem,onClick:()=>{r(),i()},children:[(0,T.jsx)("span",{children:c("menu.openTab")}),(0,T.jsx)("span",{className:a.menuShortcut,children:c("menu.openTabHint")})]}),(0,T.jsx)("div",{className:a.menuDivider})]}),(0,T.jsxs)("div",{className:a.menuItem,onClick:()=>{s(),i()},children:[(0,T.jsx)("span",{children:c("menu.insertMention")}),(0,T.jsx)("span",{className:a.menuShortcut,children:"@"})]}),!o.isDir&&(0,T.jsxs)("div",{className:a.menuItem,onClick:()=>{b(),i()},children:[(0,T.jsx)("span",{children:c("menu.insertCode")}),(0,T.jsx)("span",{className:a.menuShortcut,children:c("menu.insertCodeHint")})]}),(0,T.jsx)("div",{className:a.menuDivider}),(0,T.jsx)("div",{className:a.menuItem,onClick:()=>{f(),i()},children:(0,T.jsx)("span",{children:c("menu.reveal")})}),(0,T.jsx)("div",{className:a.menuDivider}),o.isDir&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("div",{className:a.menuItem,onClick:()=>{u(),i()},children:(0,T.jsx)("span",{children:c("menu.newFile")})}),(0,T.jsx)("div",{className:a.menuItem,onClick:()=>{d(),i()},children:(0,T.jsx)("span",{children:c("menu.newFolder")})}),(0,T.jsx)("div",{className:a.menuDivider})]}),(0,T.jsxs)("div",{className:a.menuItem,onClick:()=>{p(),i()},children:[(0,T.jsx)("span",{children:c("menu.rename")}),(0,T.jsx)("span",{className:a.menuShortcut,children:"F2"})]}),(0,T.jsxs)("div",{className:a.menuItem,onClick:()=>{x(),i()},children:[(0,T.jsx)("span",{style:{color:"#f44336"},children:c("menu.delete")}),(0,T.jsx)("span",{className:a.menuShortcut,children:"Del"})]})]})};var kt=require("react");var G=require("react/jsx-runtime"),En=({x:e,y:t,onClose:o,onNewFile:n,onNewFolder:i,onToggleSearch:r,onExpandAll:s,onCollapseAll:b,onRefresh:f,onOpenOptions:u})=>{let d=(0,kt.useRef)(null),p=Z();(0,kt.useEffect)(()=>{let c=C=>{d.current&&!d.current.contains(C.target)&&o()},m=C=>{C.key==="Escape"&&o()};return window.addEventListener("mousedown",c),window.addEventListener("keydown",m),()=>{window.removeEventListener("mousedown",c),window.removeEventListener("keydown",m)}},[o]);let x=Math.min(t,Math.max(8,window.innerHeight-300)),E=Math.min(e,Math.max(8,window.innerWidth-220));return(0,G.jsxs)("div",{ref:d,className:a.contextMenu,style:{top:x,left:E},children:[(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{n(),o()},children:(0,G.jsx)("span",{children:p("menu.newFile")})}),(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{i(),o()},children:(0,G.jsx)("span",{children:p("menu.newFolder")})}),(0,G.jsx)("div",{className:a.menuDivider}),(0,G.jsxs)("div",{className:a.menuItem,onClick:()=>{r(),o()},children:[(0,G.jsx)("span",{children:p("menu.search")}),(0,G.jsx)("span",{className:a.menuShortcut,children:"Ctrl+F"})]}),(0,G.jsx)("div",{className:a.menuDivider}),(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{s(),o()},children:(0,G.jsx)("span",{children:p("menu.expandAll")})}),(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{b(),o()},children:(0,G.jsx)("span",{children:p("menu.collapseAll")})}),(0,G.jsx)("div",{className:a.menuDivider}),(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{f(),o()},children:(0,G.jsx)("span",{children:p("menu.refresh")})}),(0,G.jsx)("div",{className:a.menuDivider}),(0,G.jsx)("div",{className:a.menuItem,onClick:()=>{u(),o()},children:(0,G.jsx)("span",{children:p("menu.options")})})]})};var Lt=require("react");var g=require("react/jsx-runtime"),kn=({options:e,onChange:t,onReset:o,onClose:n})=>{let i=(0,Lt.useRef)(null),r=Z();(0,Lt.useEffect)(()=>{let u=p=>{i.current&&!i.current.contains(p.target)&&n()},d=p=>{p.key==="Escape"&&n()};return document.addEventListener("mousedown",u,!0),document.addEventListener("keydown",d,!0),()=>{document.removeEventListener("mousedown",u,!0),document.removeEventListener("keydown",d,!0)}},[n]);let s=u=>{t({density:u})},b=u=>{let d=parseFloat(u.target.value);Number.isNaN(d)||t({scale:Math.round(d*100)/100})},f=u=>{t({singleClickAction:u})};return(0,g.jsxs)("div",{ref:i,className:a.optionsPopover,children:[(0,g.jsxs)("div",{className:a.optionsHeader,children:[(0,g.jsxs)("div",{className:a.optionsHeaderTitle,children:[(0,g.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"currentColor",style:{marginRight:"6px"},children:(0,g.jsx)("path",{d:"M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872l-.1-.34zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z"})}),r("options.title")]}),(0,g.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"4px"},children:[(0,g.jsx)("button",{className:a.optionsIconBtn,title:r("options.reset"),onClick:o,children:(0,g.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"currentColor",children:(0,g.jsx)("path",{d:"M13.65 2.35A7.958 7.958 0 0 0 8 0a8 8 0 1 0 8 8h-2a6 6 0 1 1-1.76-4.24l-2.24 2.24H16V0l-2.35 2.35z"})})}),(0,g.jsx)("button",{className:a.optionsIconBtn,title:r("options.close"),onClick:n,children:(0,g.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"currentColor",children:(0,g.jsx)("path",{d:"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"})})})]})]}),(0,g.jsxs)("div",{className:a.optionsBody,children:[(0,g.jsxs)("div",{className:a.optionsSection,children:[(0,g.jsx)("div",{className:a.optionsSectionTitle,children:r("options.scaleDensity")}),(0,g.jsxs)("div",{className:a.segmentGroup,children:[(0,g.jsx)("button",{type:"button",className:`${a.segmentBtn} ${e.density==="compact"?a.segmentBtnActive:""}`,onClick:()=>s("compact"),children:r("options.density.compact")}),(0,g.jsx)("button",{type:"button",className:`${a.segmentBtn} ${e.density==="normal"?a.segmentBtnActive:""}`,onClick:()=>s("normal"),children:r("options.density.normal")}),(0,g.jsx)("button",{type:"button",className:`${a.segmentBtn} ${e.density==="relaxed"?a.segmentBtnActive:""}`,onClick:()=>s("relaxed"),children:r("options.density.relaxed")})]}),(0,g.jsxs)("div",{className:a.optionsRow,style:{marginTop:"6px"},children:[(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.zoom")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.zoomHint")})]}),(0,g.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[(0,g.jsxs)("span",{className:a.optionsBadge,children:[Math.round(e.scale*100),"%"]}),e.scale!==1&&(0,g.jsx)("button",{type:"button",className:a.optionsMiniBtn,title:r("options.zoomReset"),onClick:()=>t({scale:1}),children:"1x"})]})]}),(0,g.jsx)("input",{type:"range",min:"0.75",max:"1.35",step:"0.05",value:e.scale,onChange:b,className:a.optionsSlider})]}),(0,g.jsxs)("div",{className:a.optionsSection,children:[(0,g.jsx)("div",{className:a.optionsSectionTitle,children:r("options.motion")}),(0,g.jsxs)("div",{className:a.optionsRow,children:[(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.motionSmooth")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.motionSmoothHint")})]}),(0,g.jsx)("div",{className:`${a.switch} ${e.enableMotion?a.switchActive:""}`,onClick:()=>t({enableMotion:!e.enableMotion}),role:"switch","aria-checked":e.enableMotion,children:(0,g.jsx)("div",{className:`${a.switchKnob} ${e.enableMotion?a.switchKnobActive:""}`})})]})]}),(0,g.jsxs)("div",{className:a.optionsSection,children:[(0,g.jsx)("div",{className:a.optionsSectionTitle,children:r("options.workspace")}),(0,g.jsxs)("div",{className:a.optionsRow,children:[(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.hidden")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.hiddenHint")})]}),(0,g.jsx)("div",{className:`${a.switch} ${e.showHiddenFiles?a.switchActive:""}`,onClick:()=>t({showHiddenFiles:!e.showHiddenFiles}),role:"switch","aria-checked":e.showHiddenFiles,children:(0,g.jsx)("div",{className:`${a.switchKnob} ${e.showHiddenFiles?a.switchKnobActive:""}`})})]}),(0,g.jsxs)("div",{className:a.optionsRow,children:[(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.git")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.gitHint")})]}),(0,g.jsx)("div",{className:`${a.switch} ${e.showGitBadges?a.switchActive:""}`,onClick:()=>t({showGitBadges:!e.showGitBadges}),role:"switch","aria-checked":e.showGitBadges,children:(0,g.jsx)("div",{className:`${a.switchKnob} ${e.showGitBadges?a.switchKnobActive:""}`})})]}),(0,g.jsxs)("div",{className:a.optionsRow,children:[(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.compact")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.compactHint")})]}),(0,g.jsx)("div",{className:`${a.switch} ${e.compactFolders?a.switchActive:""}`,onClick:()=>t({compactFolders:!e.compactFolders}),role:"switch","aria-checked":e.compactFolders,children:(0,g.jsx)("div",{className:`${a.switchKnob} ${e.compactFolders?a.switchKnobActive:""}`})})]})]}),(0,g.jsxs)("div",{className:a.optionsSection,children:[(0,g.jsx)("div",{className:a.optionsSectionTitle,children:r("options.interaction")}),(0,g.jsx)("div",{className:a.optionsRow,children:(0,g.jsxs)("div",{className:a.optionsLabelWrap,children:[(0,g.jsx)("span",{className:a.optionsLabel,children:r("options.clickBehavior")}),(0,g.jsx)("span",{className:a.optionsSubLabel,children:r("options.clickBehaviorHint")})]})}),(0,g.jsxs)("div",{className:a.segmentGroup,style:{marginTop:"4px"},children:[(0,g.jsx)("button",{type:"button",className:`${a.segmentBtn} ${e.singleClickAction==="select"?a.segmentBtnActive:""}`,onClick:()=>f("select"),children:r("options.clickSelect")}),(0,g.jsx)("button",{type:"button",className:`${a.segmentBtn} ${e.singleClickAction==="mention"?a.segmentBtnActive:""}`,onClick:()=>f("mention"),children:r("options.clickMention")})]})]})]})]})};var Pe=require("react");var S=require("react/jsx-runtime");function Ln(e){let t=e.lastIndexOf(".");return t<=0?"":e.slice(t+1).toLowerCase()}function ao(e,t){if(t)return"#dcb67a";let o=Ln(e),n=e.toLowerCase();if(n==="dockerfile"||n.startsWith("dockerfile."))return"#2496ed";if(n===".gitignore"||n===".gitattributes")return"#f14e32";if(n==="package.json")return"#cb3837";if(n.startsWith(".env"))return"#ecd53f";switch(o){case"ts":case"mts":case"cts":return"#3178c6";case"tsx":return"#3178c6";case"js":case"mjs":case"cjs":return"#f7df1e";case"jsx":return"#00d8ff";case"py":case"pyw":return"#3572a5";case"rs":return"#dea584";case"go":return"#00add8";case"c":case"h":return"#a8b9cc";case"cpp":case"cc":case"cxx":case"hpp":return"#00599c";case"cs":return"#178600";case"java":case"jar":return"#b07219";case"kt":case"kts":return"#a97bff";case"swift":return"#f05138";case"php":return"#777bb4";case"rb":return"#cc342d";case"html":case"htm":return"#e34c26";case"css":return"#42a5f5";case"scss":case"sass":return"#cd6799";case"less":return"#1d365d";case"json":case"jsonc":case"json5":return"#cbcb41";case"yaml":case"yml":return"#cb171e";case"toml":return"#9c4221";case"md":case"markdown":case"mdx":return"#519aba";case"sql":return"#e38c00";case"sh":case"bash":case"zsh":return"#89e051";case"ps1":case"psm1":return"#012456";case"svg":return"#ff9800";case"png":case"jpg":case"jpeg":case"gif":case"webp":case"ico":return"#ab47bc";case"zip":case"tar":case"gz":case"7z":case"rar":return"#ec407a";default:return"#90a4ae"}}function Rt(e,t,o=!1,n=16){if(t){let f=o?"#e5c07b":"#dcb67a";return o?(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("path",{d:"M1.5 2.5C1.5 1.94772 1.94772 1.5 2.5 1.5H6.29289C6.5581 1.5 6.81249 1.60536 7 1.79289L8.20711 3H13.5C14.0523 3 14.5 3.44772 14.5 4V5H2.5L1.5 2.5Z",fill:f,opacity:"0.8"}),(0,S.jsx)("path",{d:"M1.5 5.5H14.5L13.5 13.5C13.5 14.0523 13.0523 14.5 12.5 14.5H3.5C2.94772 14.5 2.5 14.0523 2.5 13.5L1.5 5.5Z",fill:f}),(0,S.jsx)("path",{d:"M1.5 5.5L2.8 14H13.2L14.5 5.5H1.5Z",fill:"#ffe082",fillOpacity:"0.25"})]}):(0,S.jsx)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:(0,S.jsx)("path",{d:"M1.5 2.5C1.5 1.94772 1.94772 1.5 2.5 1.5H6.29289C6.5581 1.5 6.81249 1.60536 7 1.79289L8.20711 3H13.5C14.0523 3 14.5 3.44772 14.5 4V13.5C14.5 14.0523 14.0523 14.5 13.5 14.5H2.5C1.94772 14.5 1.5 14.0523 1.5 13.5V2.5Z",fill:f})})}let i=Ln(e),r=e.toLowerCase(),s=ao(e,!1);if(i==="ts")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{width:"16",height:"16",rx:"2.5",fill:"#3178c6"}),(0,S.jsx)("text",{x:"3",y:"12",fill:"#ffffff",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:"TS"})]});if(i==="tsx")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{width:"16",height:"16",rx:"2.5",fill:"#3178c6"}),(0,S.jsx)("circle",{cx:"8",cy:"8",r:"2",fill:"#00d8ff"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none",transform:"rotate(60 8 8)"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none",transform:"rotate(120 8 8)"})]});if(i==="js"||i==="mjs"||i==="cjs")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{width:"16",height:"16",rx:"2.5",fill:"#f7df1e"}),(0,S.jsx)("text",{x:"3.5",y:"12",fill:"#000000",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",children:"JS"})]});if(i==="jsx")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{width:"16",height:"16",rx:"2.5",fill:"#20232a"}),(0,S.jsx)("circle",{cx:"8",cy:"8",r:"2",fill:"#00d8ff"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none",transform:"rotate(60 8 8)"}),(0,S.jsx)("ellipse",{cx:"8",cy:"8",rx:"5",ry:"2.2",stroke:"#00d8ff",strokeWidth:"0.9",fill:"none",transform:"rotate(120 8 8)"})]});if(i==="py")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("path",{d:"M7.9 1.5C5.2 1.5 5.3 2.7 5.3 2.7V4H8V4.4H3.8C2.5 4.4 1.5 5.5 1.5 7.2C1.5 8.9 2.3 9.4 3.3 9.4H4.3V8.1C4.3 6.6 5.5 5.5 7 5.5H9.6C10.5 5.5 11.2 4.8 11.2 3.9V2.7C11.2 1.8 10.3 1.5 7.9 1.5ZM6.5 2.6C6.9 2.6 7.2 2.9 7.2 3.3C7.2 3.7 6.9 4 6.5 4C6.1 4 5.8 3.7 5.8 3.3C5.8 2.9 6.1 2.6 6.5 2.6Z",fill:"#3572a5"}),(0,S.jsx)("path",{d:"M8.1 14.5C10.8 14.5 10.7 13.3 10.7 13.3V12H8V11.6H12.2C13.5 11.6 14.5 10.5 14.5 8.8C14.5 7.1 13.7 6.6 12.7 6.6H11.7V7.9C11.7 9.4 10.5 10.5 9 10.5H6.4C5.5 10.5 4.8 11.2 4.8 12.1V13.3C4.8 14.2 5.7 14.5 8.1 14.5ZM9.5 13.4C9.1 13.4 8.8 13.1 8.8 12.7C8.8 12.3 9.1 12 9.5 12C9.9 12 10.2 12.3 10.2 12.7C10.2 13.1 9.9 13.4 9.5 13.4Z",fill:"#ffd43b"})]});if(i==="rs")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("circle",{cx:"8",cy:"8",r:"6.5",stroke:"#dea584",strokeWidth:"1.2",fill:"#1e1e1e"}),(0,S.jsx)("path",{d:"M5.5 5H9C9.8 5 10.5 5.5 10.5 6.3C10.5 7 10 7.6 9.3 7.8L10.8 11H9.3L8 8.2H7V11H5.5V5ZM7 7.1H8.8C9.2 7.1 9.5 6.8 9.5 6.4C9.5 6 9.2 5.8 8.8 5.8H7V7.1Z",fill:"#dea584"})]});if(i==="go")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{width:"16",height:"16",rx:"2.5",fill:"#00add8"}),(0,S.jsx)("text",{x:"2",y:"11.5",fill:"#ffffff",fontSize:"8",fontWeight:"bold",fontFamily:"sans-serif",children:"GO"})]});if(i==="json")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("path",{d:"M2.5 2C2.5 1.44772 2.94772 1 3.5 1H10L14 5V14C14 14.5523 13.5523 15 13 15H3.5C2.94772 15 2.5 14.5523 2.5 14V2Z",fill:"#2d3748"}),(0,S.jsx)("text",{x:"4",y:"11",fill:"#cbcb41",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:"{}"})]});if(i==="md"||i==="markdown")return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("rect",{x:"1",y:"3",width:"14",height:"10",rx:"1.5",stroke:"#519aba",strokeWidth:"1.2",fill:"#1e1e1e"}),(0,S.jsx)("path",{d:"M3.5 10V6L5.5 8.5L7.5 6V10",stroke:"#519aba",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"}),(0,S.jsx)("path",{d:"M11 6V10M9.5 8.5L11 10L12.5 8.5",stroke:"#519aba",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]});if(r===".gitignore"||r===".gitattributes")return(0,S.jsx)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:(0,S.jsx)("path",{d:"M14.6 7.4L8.6 1.4C8.2 1 7.6 1 7.2 1.4L1.4 7.2C1 7.6 1 8.2 1.4 8.6L7.4 14.6C7.8 15 8.4 15 8.8 14.6L14.6 8.8C15 8.4 15 7.8 14.6 7.4ZM8.5 10.8V8.3C7.4 8.4 6.8 9 6.8 9.5C6.8 9.7 6.6 9.8 6.4 9.8C6.2 9.8 6 9.6 6 9.4C6 8.3 7 7.3 8.5 7.1V5.5C8.1 5.4 7.8 5 7.8 4.5C7.8 3.9 8.2 3.5 8.8 3.5C9.4 3.5 9.8 3.9 9.8 4.5C9.8 5 9.4 5.4 9.1 5.5V10.8C9.4 10.9 9.8 11.3 9.8 11.8C9.8 12.4 9.4 12.8 8.8 12.8C8.2 12.8 7.8 12.4 7.8 11.8C7.8 11.3 8.1 10.9 8.5 10.8Z",fill:"#f14e32"})});if(r==="dockerfile"||r.startsWith("dockerfile."))return(0,S.jsx)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:(0,S.jsx)("path",{d:"M14.5 7.5C14 7.5 13.5 7.8 13.2 8.2C12.4 7.7 11.2 7.7 10.5 8.2V5H8.5V7H9.5V8.5H5.5V6H3.5V8.5H2V7H1V8.5C0.4 8.8 0 9.4 0 10C0 12.2 2.5 14 6.5 14C11.5 14 14.8 11.2 15 8.5C15 8 14.8 7.5 14.5 7.5Z",fill:"#2496ed"})});let b=i.slice(0,3).toUpperCase();return(0,S.jsxs)("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none",style:{flexShrink:0},children:[(0,S.jsx)("path",{d:"M3 2C3 1.44772 3.44772 1 4 1H10L14 5V14C14 14.5523 13.5523 15 13 15H4C3.44772 15 3 14.5523 3 14V2Z",fill:"#2b313c",stroke:"#3e4451",strokeWidth:"0.8"}),(0,S.jsx)("path",{d:"M10 1V5H14",fill:"#3e4451",opacity:"0.6"}),b?(0,S.jsx)("text",{x:"4",y:"11",fill:s,fontSize:"6",fontWeight:"bold",fontFamily:"monospace",children:b}):(0,S.jsx)("circle",{cx:"8",cy:"9",r:"1.8",fill:s})]})}var j=require("react/jsx-runtime"),Rn=({entry:e,relativePath:t,onConfirm:o,onClose:n})=>{let[i,r]=(0,Pe.useState)(!1),[s,b]=(0,Pe.useState)(null),f=(0,Pe.useRef)(null),u=(0,Pe.useRef)(null),d=Z();(0,Pe.useEffect)(()=>{f.current?.focus();let x=c=>{c.key==="Escape"&&(c.preventDefault(),n())},E=c=>{u.current&&!u.current.contains(c.target)&&n()};return document.addEventListener("keydown",x),document.addEventListener("mousedown",E),()=>{document.removeEventListener("keydown",x),document.removeEventListener("mousedown",E)}},[n]);let p=async()=>{if(!i){r(!0),b(null);try{await o(),n()}catch(x){b(x?.message||d("delete.failed")),r(!1)}}};return(0,j.jsx)("div",{className:a.modalOverlay,children:(0,j.jsxs)("div",{ref:u,className:a.modalCard,role:"dialog","aria-modal":"true",children:[(0,j.jsxs)("div",{className:a.modalHeader,children:[(0,j.jsxs)("div",{className:a.modalTitleWrap,children:[(0,j.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 16 16",fill:"currentColor",children:(0,j.jsx)("path",{d:"M6.5 1h3a.5.5 0 0 1 .5.5v1H14a.5.5 0 0 1 0 1h-.6l-.8 11.2A2 2 0 0 1 10.6 16H5.4a2 2 0 0 1-2-1.8L2.6 3.5H2a.5.5 0 0 1 0-1h4v-1a.5.5 0 0 1 .5-.5zM7 2v.5h2V2H7zm-2.4 12.4a1 1 0 0 0 1 .6h5.2a1 1 0 0 0 1-.9L12.4 3.5H3.6l.8 10.9h.2zm2.9-9.9a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zm3 0a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5z"})}),(0,j.jsx)("span",{children:e.isDir?d("delete.title.dir"):d("delete.title.file")})]}),(0,j.jsx)("button",{className:a.optionsIconBtn,title:d("options.close"),onClick:n,children:(0,j.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"currentColor",children:(0,j.jsx)("path",{d:"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"})})})]}),(0,j.jsxs)("div",{className:a.modalBody,children:[(0,j.jsx)("div",{children:e.isDir?d("delete.confirm.dir"):d("delete.confirm.file")}),(0,j.jsxs)("div",{className:a.modalItemPreview,children:[(0,j.jsx)("span",{className:a.iconWrap,children:Rt(e.name,e.isDir,!1,16)}),(0,j.jsxs)("div",{className:a.modalItemInfo,children:[(0,j.jsx)("div",{className:a.modalItemName,children:e.name}),(0,j.jsx)("div",{className:a.modalItemPath,children:t})]})]}),e.isDir&&(0,j.jsx)("div",{className:a.modalWarning,children:d("delete.warning")}),s&&(0,j.jsx)("div",{className:a.modalErrorBanner,children:s})]}),(0,j.jsxs)("div",{className:a.modalFooter,children:[(0,j.jsx)("button",{ref:f,type:"button",className:a.modalBtnCancel,onClick:n,disabled:i,children:d("delete.cancel")}),(0,j.jsx)("button",{type:"button",className:a.modalBtnDanger,onClick:p,disabled:i,children:d(i?"delete.deleting":"delete.confirm")})]})]})})};var Oe=Qn(require("react"),1);var et=require("react");var Ee="",$e=null;function Nn(e){e&&(Ee=e)}function st(e,t){try{return e?.get?e.get(t):e?.reflect?.get?e.reflect.get(t,!1):e?.[t]}catch{try{return e?.reflect?.get?.(t,!1)}catch{return}}}function Mt(e,t){if(t)return Ee=t,t;if(Ee)return Ee;try{let o=st(e,"sessions");if(o){let n=o.list?.getSnapshot?.();if(n?.byId){for(let[r,s]of Object.entries(n.byId))if((s?.retainedBy?.mainView??0)>0)return Ee=r,r;if(n.activeId)return Ee=n.activeId,n.activeId;if(Array.isArray(n.ids)&&n.ids.length>0){let r=n.ids[n.ids.length-1];return Ee=r,r}let i=Object.keys(n.byId);if(i.length>0){let r=i[i.length-1];return Ee=r,r}}if(o.active?.id)return Ee=o.active.id,o.active.id;if(o.current?.id)return Ee=o.current.id,o.current.id}}catch{}return""}function Qe(){if(typeof document>"u")return null;let e=document.querySelector('[data-composer-input="true"]')??document.querySelector("[data-composer-input]");if(e)return e;let t=document.querySelector('[data-slot="conversation"]')??document.querySelector('[data-slot*="conversation"]')??document.body,o=t.querySelector('[contenteditable="true"][role="textbox"]')??t.querySelector('[contenteditable="true"]');return o||(document.querySelector("textarea[data-phase]")??document.querySelector("textarea")??document.querySelector('[contenteditable="true"]')??null)}function Nt(){try{if(typeof document>"u")return;let e=Qe();if(!e)return;if(e.tagName==="TEXTAREA"||e.tagName==="INPUT"){let t=e,o=t.selectionStart,n=t.selectionEnd;typeof o=="number"&&typeof n=="number"&&Number.isFinite(o)&&Number.isFinite(n)&&($e={start:Math.max(0,Math.min(o,t.value.length)),end:Math.max(o,Math.min(n,t.value.length)),draft:t.value,timestamp:Date.now()})}else if(e.isContentEditable){let t=window.getSelection();if(t&&t.rangeCount>0&&t.anchorNode&&e.contains(t.anchorNode)){let o=t.getRangeAt(0);if(o&&o.startContainer&&e.contains(o.startContainer)){let n=o.startContainer.nodeType===Node.TEXT_NODE?o.startContainer.nodeValue?.length??0:o.startContainer.childNodes.length,i=Math.max(0,Math.min(o.startOffset,n)),r=o.cloneRange();r.selectNodeContents(e),r.setEnd(o.startContainer,i);let s=r.toString().length,b=o.toString().length;$e={start:s,end:s+b,draft:e.innerText??e.textContent??"",timestamp:Date.now()}}}}}catch{}}var Pt=!1;function Mn(){if(Pt||typeof document>"u")return()=>{};Pt=!0;let e=()=>Nt();return document.addEventListener("selectionchange",e,{passive:!0}),document.addEventListener("keyup",e,{passive:!0}),document.addEventListener("mouseup",e,{passive:!0}),document.addEventListener("input",e,{passive:!0}),document.addEventListener("focusin",e,{passive:!0}),()=>{document.removeEventListener("selectionchange",e),document.removeEventListener("keyup",e),document.removeEventListener("mouseup",e),document.removeEventListener("input",e),document.removeEventListener("focusin",e),Pt=!1}}function io(e,t){if(!t||e.length===0)return t;let{start:o,end:n}=t,i=r=>!!(r&&!/[\s\r\n\t]/.test(r));if(o===n&&o>0&&o<e.length){let r=e[o-1],s=e[o];if(i(r)&&i(s)){for(;o<e.length&&i(e[o]);)o++;n=o}}return{start:o,end:n}}function $t(e,t){let o=Qe();if(o&&(o.tagName==="TEXTAREA"||o.tagName==="INPUT")){let n=o;if(!n.disabled&&!n.readOnly){let i=n.selectionStart,r=n.selectionEnd;if(typeof i=="number"&&typeof r=="number"&&Number.isFinite(i)&&Number.isFinite(r)&&(document.activeElement===n||n.value===e)){let s=Math.max(0,Math.min(i,e.length)),b=Math.max(s,Math.min(r,e.length));return $e={start:s,end:b,draft:e,timestamp:Date.now()},{start:s,end:b}}}}if($e){let n=Math.max(0,Math.min($e.start,e.length)),i=Math.max(n,Math.min($e.end,e.length));return{start:n,end:i}}return null}function Ot(e,t){let o=3,n=()=>{o-=1;let i=Qe();if(i){if(i.tagName==="TEXTAREA"||i.tagName==="INPUT"){let r=i;if(r.disabled||r.readOnly)return;let s=Math.max(0,Math.min(t,r.value.length));r.focus(),r.setSelectionRange(s,s),$e={start:s,end:s,draft:r.value,timestamp:Date.now()};return}else if(i.isContentEditable){i.focus(),$e={start:t,end:t,draft:e,timestamp:Date.now()};return}o>0&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(n):setTimeout(n,16))}};typeof requestAnimationFrame=="function"?requestAnimationFrame(n):setTimeout(n,16)}function zt(e,t,o){let n=io(e,o);if(!n||e===""){let d=e.trim()===""?t:`${e}${/\s$/.test(e)?"":" "}${t}`;return{draft:d,caretAfter:d.length}}let i=e.slice(0,n.start),r=e.slice(n.end),s=i===""||/\s$/.test(i)?"":" ",b=r===""||/^\s/.test(r)||/\s$/.test(t)?"":" ",f=`${i}${s}${t}${b}${r}`,u=i.length+s.length+t.length;return{draft:f,caretAfter:u}}function so(e,t){let o=e.replace(/[\\/]+$/,"").replace(/\\/g,"/"),n=t?`${o}/`:o;return/\s/.test(n)?`@"${n}"`:`@${n}`}function jt(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t===-1?e:e.slice(t+1)}function Ge(e,t,o,n,i){try{let r=so(o,n),s=jt(o),b=n?`${s}/`:s,f=n?"folder":"file";if(i&&typeof document<"u"){let c=Qe();if(c){let m=null;if(typeof document.caretRangeFromPoint=="function")m=document.caretRangeFromPoint(i.x,i.y);else if(typeof document.caretPositionFromPoint=="function"){let C=document.caretPositionFromPoint(i.x,i.y);C&&C.offsetNode&&(m=document.createRange(),m.setStart(C.offsetNode,C.offset),m.collapse(!0))}if(m&&c.contains(m.startContainer)){let C=window.getSelection();C?.removeAllRanges(),C?.addRange(m),c.focus({preventScroll:!0})}}}let u=st(e,"sessions"),d=Mt(e,t),p=d&&u?.scope?u.scope(d):void 0,x=st(e,"conversation");if(x&&p){let c=x.input?.for(p);if(c){if(c.draftEditor&&typeof c.draftEditor.insertFileReferences=="function")try{let C=c.rev??c.state?.getSnapshot?.()?.draftRev??0,w=c.draftEditor.insertFileReferences([{source:"reference",ref:r,label:b,appearance:f,clipboardText:r}]),M=c.rev??c.state?.getSnapshot?.()?.draftRev??0;if(w||M!==C)return c.focus?.(),!0}catch(C){console.warn("[dsh-explorer] draftEditor.insertFileReferences failed, trying actx.bail:",C)}let m=c.actions?.captureInsertion?.()??c.captureInsertion?.();if(m&&m.draftRev!==void 0){let C=c.projection?.detectText??"",w=m.start>0?C[m.start-1]??"":"";if(!w)try{let H=window.getSelection();if(H&&H.anchorNode){let ke=H.anchorNode.textContent??"",ne=H.anchorOffset;ne>0&&(w=ke[ne-1]??"")}}catch{}if(!w){let H=c.state?.getSnapshot?.()?.draft??"";m.start>0&&m.start<=H.length&&(w=H[m.start-1]??"")}if(w&&!/\s/.test(w)){if(typeof c.actions?.insertText=="function")try{c.actions.insertText(" ",m)}catch{}else if(typeof c.insertText=="function")try{c.insertText(" ",m)}catch{}let H=c.actions?.captureInsertion?.()??c.captureInsertion?.();H&&H.draftRev!==void 0&&(m=H)}let M=c.rev??c.state?.getSnapshot?.()?.draftRev??0,V=!1;try{typeof p.bail=="function"&&(V=!!p.bail(p,"slash/input-insert-reference",{reference:{source:"reference",ref:r,label:b,appearance:f,clipboardText:r},span:m}))}catch{}if(!V)try{p.emit?.("slash/input-insert-reference",{reference:{source:"reference",ref:r,label:b,appearance:f,clipboardText:r},span:m})}catch{}let pe=c.rev??c.state?.getSnapshot?.()?.draftRev??0;if(V||pe!==M)return c.focus?.(),!0;let te="";w&&!/\s/.test(w)&&(te=" ");let le=`${te}${r} `;if(typeof c.actions?.insertText=="function")try{if(c.actions.insertText(le,m))return c.focus?.(),!0}catch{}if(typeof c.insertText=="function")try{if(c.insertText(le,m))return c.focus?.(),!0}catch{}}}}let E=Qe();if(E){if(E.isContentEditable){E.focus();let c=!1;try{let C=window.getSelection();if(C&&C.rangeCount>0){let w=C.getRangeAt(0);if(w.startContainer.nodeType===Node.TEXT_NODE){let M=w.startContainer.textContent??"";w.startOffset>0&&!/\s/.test(M[w.startOffset-1])&&(c=!0)}else if(w.startContainer.previousSibling){let M=w.startContainer.previousSibling.textContent??"";M&&!/\s/.test(M.slice(-1))&&(c=!0)}}}catch{}let m=`${c?" ":""}${r} `;try{if(document.execCommand("insertText",!1,m))return Nt(),!0}catch{}try{let C=window.getSelection();if(C&&C.rangeCount>0){let w=C.getRangeAt(0);w.deleteContents();let M=document.createTextNode(m);return w.insertNode(M),w.collapse(!1),C.removeAllRanges(),C.addRange(w),E.dispatchEvent(new Event("input",{bubbles:!0})),Nt(),!0}}catch{}}if(E.tagName==="TEXTAREA"||E.tagName==="INPUT"){let c=E,m=c.value,C=$t(m,i)??{start:c.selectionStart??m.length,end:c.selectionEnd??m.length},{draft:w,caretAfter:M}=zt(m,`${r} `,C);return c.value=w,c.dispatchEvent(new Event("input",{bubbles:!0})),Ot(w,M),!0}}if(x&&p){let c=x.input?.for(p);if(c?.setDraft){let m=c.state?.getSnapshot?.()?.draft??"",C=$t(m,i),{draft:w,caretAfter:M}=zt(m,`${r} `,C);return c.setDraft(w),Ot(w,M),!0}}return!1}catch(r){return console.warn("[dsh-explorer] insertMentionToComposer failed:",r),!1}}function Dt(e,t,o,n,i){try{let s=`
\`\`\`${o.slice(o.lastIndexOf(".")+1)||"text"} title="${o}"
${n}
\`\`\`
`,b=Mt(e,t),f=st(e,"sessions"),u=b&&f?.scope?f.scope(b):void 0,d=st(e,"conversation");if(d&&u){let x=d.input?.for(u);if(x){let E=x.actions?.captureInsertion?.()??x.captureInsertion?.();if(E&&E.draftRev!==void 0){if(typeof x.actions?.insertText=="function")try{if(x.actions.insertText(s,E))return x.focus?.(),!0}catch{}if(typeof x.insertText=="function")try{if(x.insertText(s,E))return x.focus?.(),!0}catch{}}}}let p=Qe();if(p){if(p.isContentEditable){p.focus();try{if(document.execCommand("insertText",!1,s))return Nt(),!0}catch{}}if(p.tagName==="TEXTAREA"||p.tagName==="INPUT"){let x=p,E=x.value,c=$t(E,i)??{start:x.selectionStart??E.length,end:x.selectionEnd??E.length},{draft:m,caretAfter:C}=zt(E,s,c);return x.value=m,x.dispatchEvent(new Event("input",{bubbles:!0})),Ot(m,C),!0}}return!1}catch(r){return console.warn("[dsh-explorer] insertSnippetToComposer failed:",r),!1}}var Vt="application/vnd.dsh.explorer-items",lt=null;function Dn(e,t){lt=t;let o=JSON.stringify(t);try{e.dataTransfer.setData(Vt,o)}catch{}let n=t.map(i=>i.isDir?`@${i.relativePath}/`:`@${i.relativePath}`).join(" ");try{e.dataTransfer.setData("text/plain",n)}catch{}e.dataTransfer.effectAllowed="copy"}function Tn(){setTimeout(()=>{lt=null},200)}var Ue=null;function lo(e,t){if(Ue&&document.body.contains(Ue))return Ue;let o=document.createElement("div");return o.style.position="absolute",o.style.inset="0",o.style.backgroundColor="rgba(33, 150, 243, 0.08)",o.style.border="2px dashed #007fd4",o.style.borderRadius="8px",o.style.zIndex="9999",o.style.pointerEvents="none",o.style.display="flex",o.style.flexDirection="column",o.style.alignItems="center",o.style.justifyContent="center",o.style.gap="8px",o.style.backdropFilter="blur(2px)",o.style.transition="opacity 0.15s cubic-bezier(0.2, 0, 0, 1)",o.innerHTML=`
    <div style="font-weight: 600; font-size: 13px; color: #58a6ff; background: rgba(22, 27, 34, 0.85); border: 1px solid rgba(88, 166, 255, 0.3); padding: 8px 16px; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.4); display: flex; align-items: center; gap: 8px;">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 2a.75.75 0 0 1 .75.75v8.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V2.75A.75.75 0 0 1 8 2z"/>
      </svg>
      ${t("drag.mention")}
    </div>
    <div style="font-size: 11px; opacity: 0.9; color: #8b949e; background: rgba(22, 27, 34, 0.7); padding: 3px 8px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.06);">
      ${t("drag.snippet")}
    </div>
  `,Ue=o,o}function Fn(e){let t=0,o=f=>{if(lt&&lt.length>0)return!0;try{let u=Array.from(f.dataTransfer?.types??[]);return u.includes(Vt)||u.includes("text/plain")}catch{return!1}},n=()=>document.querySelector('[data-slot="conversation.session"]')??document.querySelector('[data-slot="conversation.shell"]')??document.querySelector('[data-slot*="conversation"]')??document.querySelector(".an3WzG_root")??document.querySelector(".conversation-main")??document.querySelector("main")??document.querySelector("#root > div")??null,i=f=>{if(!o(f))return;let u=n();if(!u)return;t+=1;let d=lo(u,We(e));u.contains(d)||(getComputedStyle(u).position==="static"&&(u.style.position="relative"),u.appendChild(d))},r=f=>{o(f)&&(f.preventDefault(),f.dataTransfer&&(f.dataTransfer.dropEffect="copy"))},s=f=>{o(f)&&(t-=1,t<=0&&(t=0,Ue?.remove()))},b=async f=>{if(!o(f))return;f.preventDefault(),f.stopPropagation(),t=0,Ue?.remove();let u=lt;if(!u||u.length===0)try{let d=f.dataTransfer?.getData(Vt);d&&(u=JSON.parse(d))}catch{}if(!u||u.length===0){let d=f.dataTransfer?.getData("text/plain");if(d&&d.startsWith("@")){let p=d.replace(/^@"?/,"").replace(/"?$/,"");u=[{path:p,relativePath:p,isDir:p.endsWith("/"),name:p}]}}if(!(!u||u.length===0))try{let d=Mt(e),p=f.altKey||f.shiftKey,x={x:f.clientX,y:f.clientY};for(let E of u){if(p&&!E.isDir)try{let c=await yt(E.path);Dt(e,d,E.relativePath,c,x)}catch{Ge(e,d,E.relativePath,E.isDir,x)}else Ge(e,d,E.relativePath,E.isDir,x);x=void 0,u.length>1&&await new Promise(c=>setTimeout(c,40))}}catch(d){console.warn("[dsh-explorer] drop failed:",d)}};return document.addEventListener("dragenter",i,!0),document.addEventListener("dragover",r,!0),document.addEventListener("dragleave",s,!0),document.addEventListener("drop",b,!0),()=>{document.removeEventListener("dragenter",i,!0),document.removeEventListener("dragover",r,!0),document.removeEventListener("dragleave",s,!0),document.removeEventListener("drop",b,!0),Ue?.remove()}}var U=require("react/jsx-runtime"),Wt=({entry:e,depth:t,isExpanded:o,isSelected:n,isFocused:i,isRenaming:r=!1,gitStatus:s,relativePath:b,compactChain:f,indentStep:u=16,iconSize:d=16,enableMotion:p=!0,showGitBadges:x=!0,compactFolders:E=!0,singleClickAction:c="select",onToggle:m,onSelect:C,onDoubleClick:w,onContextMenu:M,onInsertReference:V,onCopyRelativePath:pe,onStartRename:te,onCancelRename:le,onRenameSubmit:H,onDelete:ke})=>{let ne=Z(),[fe,he]=(0,et.useState)(e.name),ce=(0,et.useRef)(null);(0,et.useEffect)(()=>{r&&(he(e.name),requestAnimationFrame(()=>{if(ce.current){ce.current.focus();let N=e.isDir?-1:e.name.lastIndexOf(".");N>0?ce.current.setSelectionRange(0,N):ce.current.select()}}))},[r,e.name,e.isDir]);let Te=N=>{let ie={path:e.path,relativePath:b,isDir:e.isDir,name:e.name};Dn(N,[ie])},A=N=>{if(N.key==="Enter"){N.stopPropagation();let ie=fe.trim();ie&&ie!==e.name?H(ie):le?.()}else N.key==="Escape"&&(N.stopPropagation(),he(e.name),le?.())},je=()=>{let N=fe.trim();N&&N!==e.name?H(N):le?.()},Ve=E&&f&&f.length>1?f.map(N=>N.name).join("/"):E&&e.compactName?e.compactName:e.name,me="",X="";s&&(s.includes("M")?(me=a.gitModified,X="M"):s.includes("?")||s.includes("A")?(me=a.gitUntracked,X="U"):s.includes("D")?(me=a.gitDeleted,X="D"):s.includes("R")&&(me=a.gitModified,X="R"));let Le=s?.includes("!");return(0,U.jsxs)("div",{className:`${a.row} ${n?a.rowSelected:""} ${i?a.rowFocused:""}`,style:{paddingLeft:`${t*u+8}px`},onClick:N=>{r||(C(N),e.isDir?m():c==="mention"&&V())},onDoubleClick:N=>{r||e.isDir||(N.stopPropagation(),w?.())},onContextMenu:M,draggable:!r,onDragStart:Te,onDragEnd:Tn,children:[Array.from({length:t}).map((N,ie)=>(0,U.jsx)("span",{className:a.indentGuide,style:{left:`${ie*u+15}px`}},ie)),(0,U.jsx)("span",{className:`${a.chevron} ${o?a.chevronExpanded:""} ${e.isDir?"":a.chevronHidden}`,style:p?void 0:{transition:"none"},onClick:N=>{N.stopPropagation(),m()},children:(0,U.jsx)("svg",{width:"10",height:"10",viewBox:"0 0 16 16",fill:"currentColor",children:(0,U.jsx)("path",{d:"M6 3.5L10.5 8 6 12.5V3.5Z"})})}),(0,U.jsx)("span",{className:a.iconWrap,children:Rt(e.name,e.isDir,o,d)}),r?(0,U.jsx)("input",{ref:ce,type:"text",className:a.inlineInput,value:fe,onChange:N=>he(N.target.value),onKeyDown:A,onBlur:je,onClick:N=>N.stopPropagation()}):(0,U.jsx)("span",{className:`${a.label} ${Le?a.labelDimmed:""} ${x?me:""}`,title:b,children:Ve}),x&&X&&(0,U.jsx)("span",{className:`${a.gitBadge} ${me}`,children:X}),!r&&(0,U.jsxs)("div",{className:a.hoverActions,onClick:N=>N.stopPropagation(),children:[(0,U.jsx)("button",{className:a.actionBtn,title:ne("row.mention"),onClick:N=>{N.stopPropagation(),V()},children:(0,U.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"currentColor",children:(0,U.jsx)("path",{d:"M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM7 5h2v2h2v2H9v2H7V9H5V7h2V5z"})})}),(0,U.jsx)("button",{className:a.actionBtn,title:ne("row.copyRelative"),onClick:N=>{N.stopPropagation(),pe()},children:(0,U.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"currentColor",children:(0,U.jsx)("path",{d:"M4 4h6v1H4v9h7v-4h1v5H3V4h1zm3-2h7v7h-1V3.7L7.7 9 7 8.3 12.3 3H7V2z"})})}),(0,U.jsx)("button",{className:a.actionBtn,title:ne("row.rename"),onClick:N=>{N.stopPropagation(),te?.()},children:(0,U.jsx)("svg",{width:"11",height:"11",viewBox:"0 0 16 16",fill:"currentColor",children:(0,U.jsx)("path",{d:"M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207l6.5-6.5zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.499.499 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11l.178-.178z"})})})]})]})};var ue=require("react/jsx-runtime"),Kt=Oe.default.memo(({entry:e,depth:t,rootPath:o,levels:n,expanded:i,selected:r,focusedPath:s,renamingPath:b,gitStatusMap:f,filterText:u,matchingPaths:d,ancestorPaths:p,creating:x,creatingName:E,createInputRef:c,options:m,indentStep:C,iconSize:w,reloadDirectory:M,onToggle:V,onSelect:pe,onOpenFile:te,onContextMenu:le,onInsertReference:H,onCopyRelativePath:ke,onStartRename:ne,onCancelRename:fe,onRenameSubmit:he,onDelete:ce,onCreatingNameChange:Te,onCreatingKeyDown:A,onCreatingBlur:je,getRelativePath:Ve})=>{let me=Z(),X=Ve(e?.path??""),Le=(e?.path??"").replace(/\\/g,"/").toLowerCase(),ie=(n[e?.path??""]??n[(e?.path??"").replace(/\\/g,"/")]??n[(e?.path??"").replace(/\//g,"\\")]??(Le?Object.entries(n).find(([D])=>D.replace(/\\/g,"/").toLowerCase()===Le)?.[1]:void 0))!==void 0,re=(0,Oe.useMemo)(()=>{if(!m.compactFolders||!e?.isDir)return;let D=[e],Me=e,De=n[Me.path]??n[Me.path.replace(/\\/g,"/")]??n[Me.path.replace(/\//g,"\\")];for(;De&&Array.isArray(De.entries);){let Je=m.showHiddenFiles?De.entries:De.entries.filter(ye=>ye&&!ye.hidden&&!ye.name.startsWith("."));if(Je.length===1&&Je[0].isDir){let ye=Je[0];D.push(ye),Me=ye,De=n[Me.path]??n[Me.path.replace(/\\/g,"/")]??n[Me.path.replace(/\//g,"\\")]}else break}return D.length>1?D:void 0},[m.compactFolders,m.showHiddenFiles,e,n]),oe=re!==void 0&&re.length>1,L=(oe?re[re.length-1]:e)?.path??"",Fe=Ve(L)||"",Re=Fe.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase(),be=(X||"").replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase(),Be=(L||"").replace(/\\/g,"/").toLowerCase(),O=(e?.path||"").replace(/\\/g,"/").toLowerCase(),Ae=!!(u&&d),qe=!!(Ae&&d&&(d.has(Re)||d.has(be)||d.has(Be)||d.has(O)||e?.path&&d.has(e.path)||e?.path&&d.has(e.path.toLowerCase())||L&&d.has(L)||L&&d.has(L.toLowerCase()))),Ze=!!(Ae&&p&&(p.has(Re)||p.has(be)||p.has(Be)||p.has(O)||e?.path&&p.has(e.path)||e?.path&&p.has(e.path.toLowerCase())||L&&p.has(L)||L&&p.has(L.toLowerCase()))),dt=(L||"").replace(/\\/g,"/").toLowerCase(),Ne=n[L]??n[L.replace(/\\/g,"/")]??n[L.replace(/\//g,"\\")]??(dt?Object.entries(n).find(([D])=>D.replace(/\\/g,"/").toLowerCase()===dt)?.[1]:void 0),Q=Ne!==void 0,_e=!!(e?.isDir&&(Ze||i.has(e.path)||i.has(L)||O&&i.has(O)||Be&&i.has(Be)||e?.path&&i.has(e.path.toLowerCase())||L&&i.has(L.toLowerCase()))),ge=!0;!e||!m.showHiddenFiles&&(e.hidden||e.name.startsWith("."))?ge=!1:Ae?e.isDir?!qe&&!Ze&&(ge=!1):qe||(ge=!1):u&&!(e.name.toLowerCase().includes(u.toLowerCase())||X.toLowerCase().includes(u.toLowerCase()))&&!e.isDir&&(ge=!1);let Xe=Oe.default.useRef(null);if((0,Oe.useEffect)(()=>{!ge||!e||!e.isDir||_e&&!Q&&Xe.current!==L&&(Xe.current=L,M(L).finally(()=>{Xe.current===L&&(Xe.current=null)}))},[ge,_e,L,e,Q,M]),(0,Oe.useEffect)(()=>{!ge||!e||m.compactFolders&&e.isDir&&e.compact&&!ie&&M(e.path)},[ge,m.compactFolders,e,ie,M]),!e||!ge)return null;let pt=r.has(e.path)||r.has(L),ht=s===e.path||s===L,ut=f?.get(Re)??f?.get(be)??f?.get(Be)??f?.get(O),ft=()=>{oe&&L!==e.path?i.has(e.path)||i.has(L)?(i.has(e.path)&&V(e.path),i.has(L)&&V(L)):(V(e.path),V(L)):V(e.path)};if(!e.isDir)return(0,ue.jsx)(Wt,{entry:e,depth:t,isExpanded:!1,isSelected:pt,isFocused:ht,isRenaming:b===e.path,gitStatus:ut,relativePath:X,indentStep:C,iconSize:w,enableMotion:m.enableMotion,showGitBadges:m.showGitBadges,compactFolders:m.compactFolders,singleClickAction:m.singleClickAction,onToggle:()=>{},onSelect:D=>pe(e.path,D),onDoubleClick:()=>te(e.path,X),onContextMenu:D=>le(e,X,D),onInsertReference:()=>H(X,!1),onCopyRelativePath:()=>ke(X),onStartRename:()=>ne(e.path),onCancelRename:fe,onRenameSubmit:D=>he(e.path,D),onDelete:()=>ce(e,X)});let ot=Q&&Array.isArray(Ne?.entries)?m.showHiddenFiles?Ne.entries:Ne.entries.filter(D=>D&&!D.hidden&&!D.name.startsWith(".")):[],rt=b===e.path||oe&&b===L;return(0,ue.jsxs)("div",{className:a.folderGroup,children:[(0,ue.jsx)(Wt,{entry:e,depth:t,isExpanded:_e,isSelected:pt,isFocused:ht,isRenaming:rt,gitStatus:ut,relativePath:Fe,compactChain:re,indentStep:C,iconSize:w,enableMotion:m.enableMotion,showGitBadges:m.showGitBadges,compactFolders:m.compactFolders,singleClickAction:m.singleClickAction,onToggle:ft,onSelect:D=>pe(L,D),onContextMenu:D=>le(e,Fe,D),onInsertReference:()=>H(Fe,!0),onCopyRelativePath:()=>ke(Fe),onStartRename:()=>ne(oe?L:e.path),onCancelRename:fe,onRenameSubmit:D=>he(oe?L:e.path,D),onDelete:()=>ce(e,Fe)}),(0,ue.jsx)("div",{className:`${a.folderChildren} ${_e?a.folderChildrenOpen:a.folderChildrenClosed}`,style:m.enableMotion?void 0:{transition:"none"},children:(0,ue.jsxs)("div",{className:a.folderChildrenInner,children:[x&&(x.parentDir===e.path||x.parentDir===L)&&(0,ue.jsxs)("div",{className:a.row,style:{paddingLeft:`${(t+1)*C+8}px`},children:[(0,ue.jsx)("span",{className:a.iconWrap,children:x.isDir?"\u{1F4C1}":"\u{1F4C4}"}),(0,ue.jsx)("input",{ref:c,autoFocus:!0,type:"text",className:a.inlineInput,placeholder:x.isDir?me("input.folderName"):me("input.fileName"),value:E,onChange:D=>Te(D.target.value),onKeyDown:A,onBlur:je})]}),ot.length>0?ot.map(D=>(0,ue.jsx)(Kt,{entry:D,depth:t+1,parentDir:L,rootPath:o,levels:n,expanded:i,selected:r,focusedPath:s,renamingPath:b,gitStatusMap:f,filterText:u,matchingPaths:d,ancestorPaths:p,creating:x,creatingName:E,createInputRef:c,options:m,indentStep:C,iconSize:w,reloadDirectory:M,onToggle:V,onSelect:pe,onOpenFile:te,onContextMenu:le,onInsertReference:H,onCopyRelativePath:ke,onStartRename:ne,onCancelRename:fe,onRenameSubmit:he,onDelete:ce,onCreatingNameChange:Te,onCreatingKeyDown:A,onCreatingBlur:je,getRelativePath:Ve},D.path)):!Ae&&Q&&Ne.entries&&Ne.entries.length===0?(0,ue.jsx)("div",{className:a.row,style:{paddingLeft:`${(t+1)*C+8}px`,opacity:.45,fontStyle:"italic",fontSize:"12px"},children:me("view.emptyFolder")}):null]})})]})});var ct=require("react");function Bn({rootPath:e,onRefresh:t,debounceMs:o=180,fallbackPollMs:n=2e4}){let i=(0,ct.useRef)(t);(0,ct.useEffect)(()=>{i.current=t},[t]),(0,ct.useEffect)(()=>{if(!e)return;let r=!1,s=null,b=!1,f=!1,u=(w=o)=>{r||(s&&clearTimeout(s),s=setTimeout(()=>{s=null,r||i.current()},w))},d=null,p=null,x=()=>{if(!(r||p))try{let w=window.location,M=w.host||(w.port?`127.0.0.1:${w.port}`:"127.0.0.1"),pe=`${w.protocol==="https:"?"wss:":"ws:"}//${M}/dsh-explorer/api/watch?dir=${encodeURIComponent(e)}`;p=new WebSocket(pe),p.onopen=()=>{f=!0},p.onclose=()=>{f=!1,p=null},p.onmessage=()=>{u()}}catch{p=null}};try{let w=`/dsh-explorer/api/events?dir=${encodeURIComponent(e)}`;d=new EventSource(w),d.onopen=()=>{b=!0},d.onmessage=M=>{b=!0;try{if(JSON.parse(M.data)?.type==="connected")return}catch{}u()},d.onerror=()=>{b||x()}}catch(w){console.warn("[dsh-explorer] SSE init error:",w),x()}let E=0,c=()=>{let w=Date.now();w-E<1500||(E=w,u(80))},m=()=>{document.visibilityState==="visible"&&c()};window.addEventListener("focus",c),document.addEventListener("visibilitychange",m);let C=setInterval(()=>{r||b||f||document.visibilityState==="visible"&&i.current()},n);return()=>{if(r=!0,s&&clearTimeout(s),clearInterval(C),window.removeEventListener("focus",c),document.removeEventListener("visibilitychange",m),d)try{d.close()}catch{}if(p)try{p.close()}catch{}}},[e,o,n])}function An({visibleFlatRows:e,focusedPath:t,expanded:o,setFocusedPath:n,setSelected:i,toggleExpand:r,onMention:s,onStartRename:b,onDelete:f}){return u=>{if(e.length===0)return;let d=e.findIndex(p=>p.entry.path===t);if(u.key==="ArrowDown"){u.preventDefault();let p=d<e.length-1?d+1:0,x=e[p];x&&(n(x.entry.path),i(new Set([x.entry.path])))}else if(u.key==="ArrowUp"){u.preventDefault();let p=d>0?d-1:e.length-1,x=e[p];x&&(n(x.entry.path),i(new Set([x.entry.path])))}else if(u.key==="ArrowRight"){let p=e[d];p?.entry.isDir&&!o.has(p.entry.path)&&(u.preventDefault(),r(p.entry.path))}else if(u.key==="ArrowLeft"){let p=e[d];p?.entry.isDir&&o.has(p.entry.path)&&(u.preventDefault(),r(p.entry.path))}else if(u.key==="Enter"){let p=e[d];p&&(u.preventDefault(),p.entry.isDir?r(p.entry.path):s(p.relativePath))}else if(u.key==="F2")t&&(u.preventDefault(),b(t));else if(u.key==="Delete"&&t){u.preventDefault();let p=e.find(x=>x.entry.path===t);p&&f(p.entry,p.relativePath)}}}var ve={scale:1,density:"normal",enableMotion:!0,showHiddenFiles:!0,showGitBadges:!0,compactFolders:!1,singleClickAction:"select"},Hn="dsh_explorer_options_v1";function In(){if(typeof window>"u"||!window.localStorage)return{...ve};try{let e=window.localStorage.getItem(Hn);if(!e)return{...ve};let t=JSON.parse(e);return{scale:typeof t.scale=="number"&&Number.isFinite(t.scale)?Math.max(.75,Math.min(1.35,Math.round(t.scale*100)/100)):ve.scale,density:t.density==="compact"||t.density==="relaxed"?t.density:"normal",enableMotion:typeof t.enableMotion=="boolean"?t.enableMotion:ve.enableMotion,showHiddenFiles:typeof t.showHiddenFiles=="boolean"?t.showHiddenFiles:ve.showHiddenFiles,showGitBadges:typeof t.showGitBadges=="boolean"?t.showGitBadges:ve.showGitBadges,compactFolders:typeof t.compactFolders=="boolean"?t.compactFolders:ve.compactFolders,singleClickAction:t.singleClickAction==="mention"?"mention":"select"}}catch{return{...ve}}}function Gt(e){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(Hn,JSON.stringify(e))}catch{}}function ze(e,t){if(e)try{if(typeof e.get=="function"){let o=e.get(t);if(o!==void 0)return o}return e[t]}catch{return}}function Pn(e,t,o,n){let i=o.replace(/\\/g,"/"),r=jt(o);try{let s=ze(e,"betterSidebar");if(s&&typeof s.openTab=="function"){s.openTab({type:"editor",title:r,path:o,id:`editor:${o}`});return}}catch{}try{let s=ze(e,"sidebarRight");if(s&&typeof s.openResource=="function"){let b=n.replace(/\\/g,"/"),f=d=>d.split("/").map(p=>encodeURIComponent(p).replace(/%3A/gi,":")).join("/"),u=t?`dsh-resource://file/session/${encodeURIComponent(t)}/${f(b)}`:`dsh-resource://file/absolute/${f(i.replace(/^\/+/,""))}`;s.openResource(u);return}}catch{}try{let s=ze(e,"tabs");if(s&&typeof s.open=="function"){s.open({path:o,title:r});return}}catch{}try{let s=e?.remote?.session;if(s&&typeof s.openWorkspacePath=="function"){s.openWorkspacePath({path:o});return}}catch{}try{window.open(`/dsh-explorer/api/read-file?path=${encodeURIComponent(o)}`,"_blank")}catch{}}var ae=require("react/jsx-runtime");function co(e,t){if(e===t)return!0;if(!e||!t||e.path!==t.path||e.truncated!==t.truncated)return!1;let o=e.entries??[],n=t.entries??[];if(o.length!==n.length)return!1;for(let i=0;i<o.length;i++){let r=o[i],s=n[i];if(r.name!==s.name||r.path!==s.path||r.isDir!==s.isDir||r.hidden!==s.hidden||r.isSymlink!==s.isSymlink||r.broken!==s.broken||r.compact!==s.compact||r.compactName!==s.compactName||r.compactPath!==s.compactPath||(r.compactChain?.length??0)!==(s.compactChain?.length??0))return!1}return!0}var $n=({ctx:e,sessionId:t,initialCwd:o})=>{let[n,i]=(0,v.useState)(o??""),[r,s]=(0,v.useState)({}),[b,f]=(0,v.useState)(()=>new Set),[u,d]=(0,v.useState)(()=>new Set),[p,x]=(0,v.useState)(null),[E,c]=(0,v.useState)(""),[m,C]=(0,v.useState)(""),[w,M]=(0,v.useState)(!1),[V,pe]=(0,v.useState)(null),[te,le]=(0,v.useState)(null),[H,ke]=(0,v.useState)(null),ne=(0,v.useRef)(null),[fe,he]=(0,v.useState)(!1),[ce,Te]=(0,v.useState)(!1),[A,je]=(0,v.useState)(()=>In()),[Ve,me]=(0,v.useState)(!1),[X,Le]=(0,v.useState)(null),[N,ie]=(0,v.useState)({isRepo:!1,entries:[]}),[re,oe]=(0,v.useState)(null),[nt,L]=(0,v.useState)(""),[Fe,Re]=(0,v.useState)(null),[be,Be]=(0,v.useState)(null),[O,Ae]=(0,v.useState)(null),[qe,Ze]=(0,v.useState)(null),dt=(0,v.useRef)(null),Ne=(0,v.useRef)(null),Q=Z(),_e=(0,v.useCallback)(l=>{je(h=>{let y={...h,...l};return Gt(y),y})},[]),ge=(0,v.useCallback)(()=>{je({...ve}),Gt({...ve})},[]),Xe=A.density==="compact"?20:A.density==="relaxed"?28:24,pt=A.density==="compact"?11.5:A.density==="relaxed"?14:13,ht=A.density==="compact"?14:A.density==="relaxed"?18:16,ut=A.density==="compact"?12:A.density==="relaxed"?20:16,ft=Math.round(Xe*A.scale),ot=Math.round(pt*A.scale),rt=Math.round(ht*A.scale),D=Math.round(ut*A.scale),Me=(0,v.useMemo)(()=>({"--dsh-row-height":`${ft}px`,"--dsh-font-size":`${ot}px`,"--dsh-icon-size":`${rt}px`,"--dsh-indent-step":`${D}px`}),[ft,ot,rt,D]);(0,v.useEffect)(()=>{t&&Nn(t)},[t]),(0,v.useEffect)(()=>{if(o&&!n){i(o);return}if(!n){let l=!0;return it(t).then(h=>{l&&h&&h.path&&(i(h.path),s({[h.path]:h}))}).catch(h=>{l&&Le(h?.message||Q("view.failedConnect"))}),()=>{l=!1}}},[t,o,n]);let De=(0,v.useCallback)(async l=>{try{Le(null);let h=await it(t,l);s(y=>{let k=l.replace(/\\/g,"/"),R=l.replace(/\//g,"\\");return{...y,[l]:h,[k]:h,[R]:h}})}catch(h){Le(h?.message||Q("view.failedLoad"))}},[t]),Je=(0,v.useRef)(A);(0,v.useEffect)(()=>{Je.current=A},[A]);let ye=(0,v.useRef)(n);(0,v.useEffect)(()=>{ye.current=n},[n]);let Zt=(0,v.useRef)(t);(0,v.useEffect)(()=>{Zt.current=t},[t]);let _t=(0,v.useRef)(b);(0,v.useEffect)(()=>{_t.current=b},[b]);let Xt=(0,v.useRef)(""),Jt=(0,v.useCallback)(async l=>{let h=l||ye.current,y=Zt.current;if(!(!h&&!y))try{let k=await an(h,y),R=JSON.stringify([k.isRepo,k.branch??"",k.entries]);if(R===Xt.current)return;Xt.current=R,ie(k)}catch{ie(k=>k.isRepo===!1&&k.entries.length===0?k:{isRepo:!1,entries:[]})}},[]),Yt=(0,v.useCallback)((l,h)=>{let y=!1,k={...l};for(let[R,P]of Object.entries(h)){if(!P||!Array.isArray(P.entries))continue;let $=Array.from(new Set([R,R.replace(/\\/g,"/"),R.replace(/\//g,"\\"),R.replace(/\\/g,"/").toLowerCase()])),q;for(let B of $){let Ie=l[B];if(Ie){q=Ie;break}}if(!(q&&co(q,P))){y=!0;for(let B of $)k[B]=P}}return y?k:null},[]),Tt=(0,v.useRef)(!1),Ft=(0,v.useRef)(!1),we=(0,v.useCallback)(async()=>{let l=ye.current;if(l){if(Tt.current){Ft.current=!0;return}Tt.current=!0;try{do{Ft.current=!1;let h=Array.from(new Set([l,...Array.from(_t.current)])),y=Je.current.showGitBadges,[k]=await Promise.all([bt(h).catch(()=>null),y?Jt(l):Promise.resolve()]);k&&s(R=>Yt(R,k)??R)}while(Ft.current)}finally{Tt.current=!1}}},[Yt,Jt]);(0,v.useEffect)(()=>{n&&(we(),f(l=>l.has(n)?l:new Set(l).add(n)))},[n,we]),Bn({rootPath:n,onRefresh:we});let Qt=(0,v.useCallback)(l=>{f(k=>{let R=new Set(k);return R.has(l)?R.delete(l):R.add(l),R});let h=l.replace(/\\/g,"/"),y=Bt.current;!y[l]&&!y[h]&&De(l)},[De]),He=(0,v.useCallback)(l=>{if(!n)return l;let h=n.replace(/\\/g,"/").replace(/\/+$/,""),y=l.replace(/\\/g,"/");return y.toLowerCase().startsWith(`${h.toLowerCase()}/`)?y.slice(h.length+1):l},[n]),Bt=(0,v.useRef)(r);(0,v.useEffect)(()=>{Bt.current=r},[r]),(0,v.useEffect)(()=>{let l=setTimeout(()=>{C(E)},200);return()=>clearTimeout(l)},[E]),(0,v.useEffect)(()=>{let l=m.trim();if(!l||!n){le(null),ke(null),pe(null),M(!1),ne.current&&(f(ne.current),ne.current=null);return}ne.current||(ne.current=new Set(b));let h=!1,y=new AbortController;return M(!0),(async()=>{try{let R=await sn(n,l,t,y.signal);if(h)return;let P=Bt.current,$=new Set,q=new Set,B=new Set,Ie=n.replace(/\\/g,"/").replace(/\/+$/,""),at=n.replace(/\//g,"\\").replace(/\\+$/,"");for(let W of R.matches){let K=W.path.replace(/\\/g,"/").toLowerCase(),ee=W.path.replace(/\//g,"\\").toLowerCase(),F=W.relativePath.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase(),z=W.relativePath.replace(/\//g,"\\").toLowerCase();if($.add(K),$.add(ee),$.add(F),$.add(z),$.add(W.path),$.add(W.path.toLowerCase()),$.add(W.relativePath),$.add(W.relativePath.toLowerCase()),W.isDir){let xe=W.path.replace(/\\/g,"/"),se=W.path.replace(/\//g,"\\");!P[W.path]&&!P[xe]&&!P[se]&&B.add(se)}let _=F.split("/"),J=_.length-1,de="";for(let xe=0;xe<J;xe++){de=de?`${de}/${_[xe]}`:_[xe],q.add(de.toLowerCase());let se=`${Ie}/${de}`,Ce=`${at}\\${de.replace(/\//g,"\\")}`;q.add(se.toLowerCase()),q.add(Ce.toLowerCase()),q.add(se),q.add(Ce),!P[se]&&!P[Ce]&&!P[se.toLowerCase()]&&!P[Ce.toLowerCase()]&&B.add(Ce)}}for(let[,W]of Object.entries(P))if(W?.entries)for(let K of W.entries){let ee=He(K.path),F=K.path.replace(/\\/g,"/").toLowerCase(),z=K.path.replace(/\//g,"\\").toLowerCase(),_=ee.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase(),J=ee.replace(/\//g,"\\").toLowerCase();if(K.name.toLowerCase().includes(l.toLowerCase())||_.includes(l.toLowerCase())){$.add(F),$.add(z),$.add(_),$.add(J),$.add(K.path),$.add(K.path.toLowerCase()),$.add(ee),$.add(ee.toLowerCase());let de=_.split("/"),xe=de.length-1,se="";for(let Ce=0;Ce<xe;Ce++){se=se?`${se}/${de[Ce]}`:de[Ce],q.add(se.toLowerCase());let Ht=`${Ie}/${se}`,gt=`${at}\\${se.replace(/\//g,"\\")}`;q.add(Ht.toLowerCase()),q.add(gt.toLowerCase()),q.add(Ht),q.add(gt),!P[Ht]&&!P[gt]&&B.add(gt)}}}if(B.size>0&&!h){let W=Array.from(new Set(Array.from(B).map(F=>F.replace(/\//g,"\\")))),K={};try{let F=await bt(W.slice(0,100));F&&typeof F=="object"&&(K=F)}catch{K={}}let ee=W.filter(F=>!K[F]&&!K[F.replace(/\\/g,"/")]&&!K[F.replace(/\//g,"\\")]);if(ee.length>0&&!h){let F=await Promise.all(ee.slice(0,60).map(async z=>{try{let _=await it(t,z);return{dir:z,listing:_}}catch{return null}}));for(let z of F)z&&z.listing&&(K[z.dir]=z.listing)}!h&&Object.keys(K).length>0&&s(F=>{let z={...F};for(let[_,J]of Object.entries(K)){if(!J)continue;let de=_.replace(/\\/g,"/"),xe=_.replace(/\//g,"\\");z[_]=J,z[de]=J,z[xe]=J,z[de.toLowerCase()]=J,z[xe.toLowerCase()]=J}return z})}h||(le($),ke(q),pe(R.matches.length),M(!1),f(W=>{let K=new Set(W);for(let ee of q)K.add(ee);return K}))}catch(R){!h&&R?.name!=="AbortError"&&M(!1)}})(),()=>{h=!0,y.abort()}},[m,n,t,He]);let On=(0,v.useMemo)(()=>{let l=new Map,h=n?n.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase():"";for(let y of N?.entries??[]){if(!y||!y.path)continue;let k=y.path.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase();l.set(k,y.xy),h&&l.set(`${h}/${k}`,y.xy);let R=k;for(;;){let P=R.lastIndexOf("/");if(P===-1||(R=R.slice(0,P),!R))break;let $=l.get(R);$?y.xy.includes("M")&&!$.includes("M")&&(l.set(R," M"),h&&l.set(`${h}/${R}`," M")):(l.set(R,y.xy),h&&l.set(`${h}/${R}`,y.xy))}}return l},[N,n]),en=(0,v.useMemo)(()=>{if(!n)return[];let l=n.replace(/\\/g,"/").toLowerCase(),h=r[n]??r[n.replace(/\\/g,"/")]??r[n.replace(/\//g,"\\")]??Object.entries(r).find(([P])=>P.replace(/\\/g,"/").toLowerCase()===l)?.[1];if(!h||!Array.isArray(h.entries))return[];let y=[],k=!!(m&&te),R=P=>{let $=P.replace(/\\/g,"/").toLowerCase(),q=r[P]??r[P.replace(/\\/g,"/")]??r[P.replace(/\//g,"\\")]??Object.entries(r).find(([B])=>B.replace(/\\/g,"/").toLowerCase()===$)?.[1];if(!(!q||!Array.isArray(q.entries)))for(let B of q.entries){if(!B||!A.showHiddenFiles&&(B.hidden||B.name.startsWith(".")))continue;let Ie=He(B.path),at=Ie.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"").toLowerCase(),W=B.path.replace(/\\/g,"/").toLowerCase();if(k&&te&&H){let ee=te.has(at)||te.has(W)||te.has(B.path)||te.has(B.path.toLowerCase());if(B.isDir){let F=H.has(at)||H.has(W)||H.has(B.path)||H.has(B.path.toLowerCase());if(!ee&&!F)continue}else if(!ee)continue}if(A.compactFolders&&B.isDir){let ee=[B],F=B,z=r[F.path]??r[F.path.replace(/\\/g,"/")]??r[F.path.replace(/\//g,"\\")];for(;z&&Array.isArray(z.entries);){let _=A.showHiddenFiles?z.entries:z.entries.filter(J=>J&&!J.hidden&&!J.name.startsWith("."));if(_.length===1&&_[0].isDir){let J=_[0];ee.push(J),F=J,z=r[F.path]??r[F.path.replace(/\\/g,"/")]??r[F.path.replace(/\//g,"\\")]}else break}if(ee.length>1){let _=He(F.path);y.push({entry:F,relativePath:_}),(k||b.has(B.path)||b.has(F.path))&&R(F.path);continue}}y.push({entry:B,relativePath:Ie});let K=k||b.has(B.path);B.isDir&&K&&R(B.path)}};return R(n),y},[n,r,b,m,te,H,He,A.showHiddenFiles,A.compactFolders]),tn=(0,v.useCallback)(async()=>{let l=new Set;n&&l.add(n);for(let[y,k]of Object.entries(r))if(l.add(y),k?.entries)for(let R of k.entries)R.isDir&&l.add(R.path);f(l);let h=Array.from(l).filter(y=>{let k=y.replace(/\\/g,"/");return!r[y]&&!r[k]});if(h.length>0)try{let y=await bt(h);s(k=>({...k,...y}))}catch{}},[n,r]),At=(0,v.useCallback)((l,h)=>{let y=h??He(l.path);Be({entry:l,relativePath:y})},[He]),zn=(0,v.useCallback)(async()=>{be&&(await pn(be.entry.path),we())},[be,we]),jn=An({visibleFlatRows:en,focusedPath:p,expanded:b,setFocusedPath:x,setSelected:d,toggleExpand:Qt,onMention:l=>{let h=t??ze(e,"sessions")?.active?.id??"";Ge(e,h,l,!1)},onStartRename:l=>Re(l),onDelete:(l,h)=>At(l,h)}),Vn=(l,h)=>{x(l),h.ctrlKey||h.metaKey?d(y=>{let k=new Set(y);return k.has(l)?k.delete(l):k.add(l),k}):d(new Set([l]))},mt=async()=>{if(!re||!nt.trim()){oe(null);return}let l=nt.trim(),h=re.parentDir;try{re.isDir?await cn(h,l):await ln(h,l),we(),f(y=>new Set(y).add(h))}catch(y){console.error("[dsh-explorer] Operation failed:",y)}finally{oe(null),L("")}},Wn=async(l,h)=>{Re(null);try{await dn(l,h),we()}catch(y){console.error("[dsh-explorer] Rename failed:",y)}},Kn=async l=>{if(l.dataTransfer.files&&l.dataTransfer.files.length>0){l.preventDefault(),l.stopPropagation();let h=n;for(let y=0;y<l.dataTransfer.files.length;y++){let k=l.dataTransfer.files[y],R=`/dsh-explorer/api/upload?dir=${encodeURIComponent(h)}&relativePath=${encodeURIComponent(k.name)}`;await fetch(R,{method:"POST",body:k})}we()}},Gn=(0,v.useCallback)(async l=>{try{await hn(l)}catch(h){Le(h?.message||Q("view.revealFailed"))}},[Q]),nn=(0,v.useCallback)((l,h)=>{Pn(e,t??"",l,h)},[e,t]),on=n?n.replace(/\\/g,"/").toLowerCase():"",Un=r[n]??r[n.replace(/\\/g,"/")]??r[n.replace(/\//g,"\\")]??(on?Object.entries(r).find(([l])=>l.replace(/\\/g,"/").toLowerCase()===on)?.[1]:void 0);return(0,ae.jsxs)("div",{className:`${a.container} ${A.enableMotion?"":a.noMotion}`,style:Me,children:[(0,ae.jsx)(wn,{title:n||Q("header.rootFallback"),searchOpen:fe,optionsOpen:ce,onToggleSearch:()=>{fe?(c(""),C(""),he(!1)):he(!0)},onToggleOptions:()=>Te(!ce),onNewFile:()=>{oe({parentDir:n,isDir:!1}),L("")},onNewFolder:()=>{oe({parentDir:n,isDir:!0}),L("")},onRefresh:()=>{we()},onExpandAll:tn,onCollapseAll:()=>{f(new Set)}}),ce&&(0,ae.jsx)(kn,{options:A,onChange:_e,onReset:ge,onClose:()=>Te(!1)}),fe&&(0,ae.jsx)(Cn,{value:E,loading:w,matchCount:V,onChange:c,onClose:()=>{c(""),C(""),he(!1)}}),(0,ae.jsxs)("div",{ref:dt,className:a.treeBody,tabIndex:0,onKeyDown:jn,onContextMenu:l=>{l.preventDefault(),Ae(null),Ze({x:l.clientX,y:l.clientY})},onDragOver:l=>{l.preventDefault(),l.dataTransfer.dropEffect="copy"},onDrop:Kn,children:[re&&re.parentDir===n&&(0,ae.jsxs)("div",{className:a.row,style:{paddingLeft:`${D+8}px`},children:[(0,ae.jsx)("span",{className:a.iconWrap,children:re.isDir?"\u{1F4C1}":"\u{1F4C4}"}),(0,ae.jsx)("input",{ref:Ne,autoFocus:!0,type:"text",className:a.inlineInput,placeholder:re.isDir?Q("input.folderName"):Q("input.fileName"),value:nt,onChange:l=>L(l.target.value),onKeyDown:l=>{l.key==="Enter"?mt():l.key==="Escape"&&oe(null)},onBlur:mt})]}),(Un?.entries??[]).map(l=>(0,ae.jsx)(Kt,{entry:l,depth:0,parentDir:n,rootPath:n,levels:r,expanded:b,selected:u,focusedPath:p,renamingPath:Fe,gitStatusMap:On,filterText:m,matchingPaths:te,ancestorPaths:H,creating:re,creatingName:nt,createInputRef:Ne,options:A,indentStep:D,iconSize:rt,reloadDirectory:De,onToggle:Qt,onSelect:Vn,onOpenFile:nn,onContextMenu:(h,y,k)=>{k.preventDefault(),k.stopPropagation(),Ze(null),Ae({x:k.clientX,y:k.clientY,entry:h,relativePath:y})},onInsertReference:(h,y)=>{let k=t??ze(e,"sessions")?.active?.id??"";Ge(e,k,h,y)},onCopyRelativePath:h=>{navigator.clipboard.writeText(h)},onStartRename:h=>Re(h),onCancelRename:()=>Re(null),onRenameSubmit:(h,y)=>Wn(h,y),onDelete:At,onCreatingNameChange:L,onCreatingKeyDown:h=>{h.key==="Enter"?mt():h.key==="Escape"&&oe(null)},onCreatingBlur:mt,getRelativePath:He},l.path)),en.length===0&&!re&&(0,ae.jsx)("div",{className:a.emptyState,children:Ve||w?Q("view.searching"):X?Q("view.error",{message:X}):m?Q("view.noMatches",{query:m}):A.showHiddenFiles?Q("view.empty"):Q("view.hiddenOnly")})]}),O&&(0,ae.jsx)(Sn,{x:O.x,y:O.y,entry:O.entry,relativePath:O.relativePath,onClose:()=>Ae(null),onOpenFile:()=>nn(O.entry.path,O.relativePath),onInsertReference:()=>{let l=t??ze(e,"sessions")?.active?.id??"";Ge(e,l,O.relativePath,O.entry.isDir)},onInsertSnippet:async()=>{let l=t??ze(e,"sessions")?.active?.id??"";try{let h=await yt(O.entry.path);Dt(e,l,O.relativePath,h)}catch(h){console.error("[dsh-explorer] Failed to read file:",h)}},onReveal:()=>Gn(O.entry.path),onNewFile:()=>{oe({parentDir:O.entry.path,isDir:!1}),L("")},onNewFolder:()=>{oe({parentDir:O.entry.path,isDir:!0}),L("")},onRename:()=>{x(O.entry.path),Re(O.entry.path)},onDelete:()=>At(O.entry,O.relativePath)}),qe&&(0,ae.jsx)(En,{x:qe.x,y:qe.y,onClose:()=>Ze(null),onNewFile:()=>{oe({parentDir:n,isDir:!1}),L("")},onNewFolder:()=>{oe({parentDir:n,isDir:!0}),L("")},onToggleSearch:()=>{he(l=>!l)},onExpandAll:tn,onCollapseAll:()=>{f(new Set)},onRefresh:we,onOpenOptions:()=>{Te(!0)}}),be&&(0,ae.jsx)(Rn,{entry:be.entry,relativePath:be.relativePath,onConfirm:zn,onClose:()=>Be(null)})]})};var Y=require("react/jsx-runtime"),po=["slots","sessions","locale"],Ut=class extends tt.Component{state={hasError:!1,error:null};static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("[dsh-explorer] Render error:",t,o)}render(){return this.state.hasError?(0,Y.jsxs)("div",{style:{padding:"16px",color:"var(--dsw-alias-label-primary, #ffffff)",fontSize:"12px",fontFamily:"var(--dsw-font-code, monospace)",display:"flex",flexDirection:"column",gap:"12px",height:"100%",boxSizing:"border-box"},children:[(0,Y.jsx)("div",{style:{fontWeight:600,color:"var(--dsw-alias-danger, #f85149)"},children:this.props.title}),(0,Y.jsx)("div",{style:{fontSize:"11px",opacity:.85,wordBreak:"break-word",background:"var(--dsw-alias-bg-hover, rgba(255, 255, 255, 0.05))",padding:"8px",borderRadius:"4px"},children:this.state.error?.message||this.props.unknownMessage}),(0,Y.jsx)("button",{type:"button",onClick:()=>this.setState({hasError:!1,error:null}),style:{padding:"6px 12px",borderRadius:"6px",border:"1px solid var(--dsw-alias-hairline, rgba(255, 255, 255, 0.15))",background:"var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08))",color:"var(--dsw-alias-label-primary, #ffffff)",cursor:"pointer",alignSelf:"flex-start",fontSize:"12px"},children:this.props.reloadLabel})]}):this.props.children}},ho=(0,tt.memo)(function({children:t}){let o=Z();return(0,Y.jsx)(Ut,{title:o("error.title"),unknownMessage:o("error.unknown"),reloadLabel:o("error.reload"),children:t})}),qt=()=>(0,Y.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:(0,Y.jsx)("path",{d:"M14 4.5V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6.5L14 4.5zm-1 0H9.5a.5.5 0 0 1-.5-.5V2H3v12h10V4.5z"})}),uo=(0,tt.memo)(function(t){let o=Ct(t.ctx);return(0,Y.jsxs)("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px",fontSize:"12px"},children:[(0,Y.jsx)(qt,{}),(0,Y.jsx)("span",{children:o("tab.title")})]})}),fo=(0,tt.memo)(function(t){return(0,Y.jsx)(bn,{ctx:t.ctx,children:(0,Y.jsx)(ho,{children:(0,Y.jsx)($n,{ctx:t.ctx,sessionId:t.sessionId})})})}),mo=({ctx:e,sessionId:t})=>{let o=Ct(e);return(0,Y.jsx)("button",{type:"button",title:o("header.toggle"),"aria-label":o("tab.title"),onClick:()=>{try{let n=e.get?e.get("sidebarRight"):e.sidebarRight;t&&n?.openTabIn?n.openTabIn(t,"explorer"):n?.openTab&&n.openTab("explorer")}catch(n){console.warn("[dsh-explorer] failed to open sidebar tab:",n)}},style:{display:"inline-flex",alignItems:"center",justifyContent:"center",background:"transparent",border:"none",cursor:"pointer",padding:"3px 6px",borderRadius:"6px",color:"var(--dsw-alias-label-secondary, #8b949e)",transition:"color 0.15s, background-color 0.15s"},onMouseEnter:n=>{n.currentTarget.style.color="var(--dsw-alias-label-primary, #ffffff)",n.currentTarget.style.backgroundColor="var(--dsw-alias-bg-hover, rgba(255, 255, 255, 0.08))"},onMouseLeave:n=>{n.currentTarget.style.color="var(--dsw-alias-label-secondary, #8b949e)",n.currentTarget.style.backgroundColor="transparent"},children:(0,Y.jsx)(qt,{})})};function go(e){e.effect(()=>{try{return xn(e)}catch(t){return console.warn("[dsh-explorer] failed to register locale:",t),()=>{}}},"dsh-explorer: locale"),e.effect(()=>{try{return Mn()}catch(t){return console.warn("[dsh-explorer] failed to setup caret tracker:",t),()=>{}}},"dsh-explorer: caret tracker"),e.effect(()=>{try{return Fn(e)}catch(t){return console.warn("[dsh-explorer] failed to attach conversation drop listener:",t),()=>{}}},"dsh-explorer: conversation drop listener"),e.slots.inject("conversation.session.header.utilities",()=>e.slots.register({name:"conversation.session.header.utilities",id:"dsh-explorer:header-button",order:15,inject:t=>({sessionId:t})},t=>(0,Y.jsx)(mo,{ctx:e,sessionId:t.sessionId}))),e.inject(["sidebarRightTabs"],t=>{let o=t.get?t.get("sidebarRightTabs"):t.sidebarRightTabs;if(!o?.register)return;let n=o.register({id:"dsh-explorer",kind:"explorer",keepMounted:!0,priority:"extension",title:()=>We(e)("tab.title"),guide:[{id:"dsh-explorer",order:5,title:()=>We(e)("tab.title"),description:()=>We(e)("tab.description"),icon:qt}]}),i=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:"dsh-explorer",inject:s=>({ctx:e,sessionId:s})},fo)),r=e.slots.inject("sidebar.right.pane.tab.title",()=>e.slots.register({name:"sidebar.right.pane.tab.title",key:"dsh-explorer",inject:s=>({ctx:e,sessionId:s})},uo));return()=>{try{r?.()}catch{}try{i?.()}catch{}try{n?.()}catch{}}})}


    return module.exports;
  }
});
