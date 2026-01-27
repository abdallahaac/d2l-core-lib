#!/usr/bin/env bash
set -euo pipefail

# ==========================================================
# Update this to your REAL Manage Files core bundle path
# (the one you already tested)
# ==========================================================
CORE_BUNDLE_SRC="/content/enforced/12361-SB-Abdallah_Abou-Chahine/brightspace-core-bundle.js?v=20260119"

OUT_DIR="d2l-core-demos"
mkdir -p "$OUT_DIR"

write_demo () {
  local file="$1"
  local title="$2"
  local inner="$3"

  cat > "${OUT_DIR}/${file}" <<EOF
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <link rel="stylesheet" href="https://s.brightspace.com/lib/fonts/0.6.1/fonts.css" />

    <!-- ✅ Your Brightspace Core bundle (you uploaded this in Manage Files) -->
    <script type="module" src="${CORE_BUNDLE_SRC}"></script>

    <style>
      html, body {
        background-color: rgba(255, 255, 255, 0) !important;
        margin: 0;
        padding: 0;
        font-family: Lato, sans-serif;
        color: #202122;
        overflow: visible !important;
        height: auto !important;
      }

      * {
        scrollbar-width: none;
        -ms-overflow-style: none;
        box-sizing: border-box;
      }
      *::-webkit-scrollbar { width: 0px; height: 0px; }

      .d2l-wrap { padding: 10px; }

      .d2l-card {
        background: #ffffff;
        border: 1px solid #cdd5dc;
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        overflow: visible !important;
        max-height: none !important;
        height: auto !important;
      }

      .d2l-accent {
        height: 4px;
        width: 54px;
        background: #006fbf;
        border-radius: 999px;
        margin-bottom: 10px;
      }

      .d2l-title {
        margin: 0;
        font-size: 18px;
        font-weight: 750;
        color: #202122;
        letter-spacing: 0.2px;
      }

      .d2l-divider {
        height: 1px;
        background: #e5e9ee;
        margin: 12px 0;
      }

      .demo-row {
        display: grid;
        gap: 12px;
      }

      .demo-note {
        font-size: 13px;
        color: #494c4e;
        line-height: 1.55;
      }

      .demo-box {
        border: 1px dashed #cdd5dc;
        border-radius: 12px;
        padding: 12px;
        background: #f9fbff;
      }

      /* Helps some components breathe */
      d2l-button,
      d2l-button-subtle,
      d2l-dropdown,
      d2l-input-text,
      d2l-input-number,
      d2l-input-checkbox,
      d2l-input-radio,
      d2l-input-search,
      d2l-tabs,
      d2l-more-less,
      d2l-alert {
        display: inline-block;
      }
    </style>
  </head>

  <body>
    <div class="d2l-wrap">
      <div class="d2l-card">
        <div class="d2l-accent"></div>
        <h2 class="d2l-title">${title}</h2>
        <div class="d2l-divider"></div>

        <div class="demo-row">
          ${inner}
        </div>
      </div>
    </div>

    <script>
      // Optional: remove "stuck" focus box after mouse clicks
      document.addEventListener("click", () => {
        setTimeout(() => {
          if (document.activeElement && document.activeElement !== document.body) {
            document.activeElement.blur();
          }
        }, 0);
      });
    </script>
  </body>
</html>
EOF
}

# ==========================================================
# DEMOS (one per component folder)
# ==========================================================

write_demo "alert.html" "d2l-alert" '
  <div class="demo-note">Basic alert types + close button.</div>
  <div class="demo-box">
    <d2l-alert type="default">Default message</d2l-alert>
    <br /><br />
    <d2l-alert type="success">Success message</d2l-alert>
    <br /><br />
    <d2l-alert type="warning">Warning message</d2l-alert>
    <br /><br />
    <d2l-alert type="critical" has-close-button>Critical message (closable)</d2l-alert>
  </div>
'

write_demo "button.html" "Buttons" '
  <div class="demo-note">Common button variants.</div>
  <div class="demo-box">
    <d2l-button primary>Primary</d2l-button>
    <d2l-button>Default</d2l-button>
    <d2l-button-subtle>Subtle</d2l-button-subtle>
  </div>
'

write_demo "more-less.html" "d2l-more-less" '
  <div class="demo-note">Expands/collapses content using max-height.</div>
  <div class="demo-box">
    <d2l-more-less max-height="120">
      <div style="padding-bottom:12px;">
        <p style="margin:0; line-height:1.6; color:#494c4e;">
          This is a long paragraph used to test the More/Less component. You can place any HTML inside:
          paragraphs, lists, callouts, etc. The component will clamp the height until expanded.
        </p>
        <div style="margin-top:12px; padding:12px; border:1px solid #d6e3f5; border-left:4px solid #006fbf; border-radius:12px; background:#f9fbff;">
          <strong>Tip:</strong> Put spacing inside your content so the toggle doesn’t feel cramped.
        </div>
      </div>
    </d2l-more-less>
  </div>
'

write_demo "tooltip.html" "Tooltips" '
  <div class="demo-note">Tooltip-help is the simplest demo.</div>
  <div class="demo-box">
    <span>Hover this:</span>
    <d2l-tooltip-help text="Helpful info goes here"></d2l-tooltip-help>
  </div>
'

write_demo "dropdown.html" "d2l-dropdown" '
  <div class="demo-note">A dropdown opener + menu container.</div>
  <div class="demo-box">
    <d2l-dropdown>
      <d2l-dropdown-button text="Open menu"></d2l-dropdown-button>
      <d2l-dropdown-menu>
        <d2l-menu-item text="Option A"></d2l-menu-item>
        <d2l-menu-item text="Option B"></d2l-menu-item>
        <d2l-menu-item text="Option C"></d2l-menu-item>
      </d2l-dropdown-menu>
    </d2l-dropdown>
  </div>
'

write_demo "list.html" "d2l-list" '
  <div class="demo-note">A simple nav-style list.</div>
  <div class="demo-box">
    <d2l-list>
      <d2l-list-item-nav href="#" text="Item 1"></d2l-list-item-nav>
      <d2l-list-item-nav href="#" text="Item 2"></d2l-list-item-nav>
      <d2l-list-item-nav href="#" text="Item 3"></d2l-list-item-nav>
    </d2l-list>
  </div>
'

write_demo "inputs.html" "Inputs" '
  <div class="demo-note">Common input components.</div>
  <div class="demo-box" style="display:grid; gap:12px;">
    <d2l-input-text label="Text Input" value="Hello"></d2l-input-text>
    <d2l-input-number label="Number Input" value="3"></d2l-input-number>
    <d2l-input-search label="Search" placeholder="Search..."></d2l-input-search>

    <div>
      <d2l-input-checkbox text="Checkbox option"></d2l-input-checkbox>
    </div>
  </div>
'

write_demo "tabs.html" "d2l-tabs" '
  <div class="demo-note">Simple tab layout.</div>
  <div class="demo-box">
    <d2l-tabs>
      <d2l-tab-panel tab-title="Tab One">
        <div style="padding:10px; color:#494c4e;">Content for Tab One</div>
      </d2l-tab-panel>
      <d2l-tab-panel tab-title="Tab Two">
        <div style="padding:10px; color:#494c4e;">Content for Tab Two</div>
      </d2l-tab-panel>
      <d2l-tab-panel tab-title="Tab Three">
        <div style="padding:10px; color:#494c4e;">Content for Tab Three</div>
      </d2l-tab-panel>
    </d2l-tabs>
  </div>
'

write_demo "progress.html" "d2l-progress" '
  <div class="demo-note">Progress bar (basic).</div>
  <div class="demo-box">
    <d2l-progress value="35" max="100"></d2l-progress>
    <div class="demo-note" style="margin-top:8px;">35 / 100</div>
  </div>
'

write_demo "switch.html" "d2l-switch" '
  <div class="demo-note">Visibility toggle switch.</div>
  <div class="demo-box">
    <d2l-switch text="Enable feature"></d2l-switch>
  </div>
'

write_demo "status-indicator.html" "d2l-status-indicator" '
  <div class="demo-note">Status states.</div>
  <div class="demo-box" style="display:grid; gap:10px;">
    <d2l-status-indicator text="Default"></d2l-status-indicator>
    <d2l-status-indicator state="success" text="Success"></d2l-status-indicator>
    <d2l-status-indicator state="warning" text="Warning"></d2l-status-indicator>
    <d2l-status-indicator state="error" text="Error"></d2l-status-indicator>
  </div>
'

write_demo "view-switcher.html" "View Switcher" '
  <div class="demo-note">A common pattern for list/grid switching.</div>
  <div class="demo-box">
    <d2l-view-switcher>
      <d2l-view-switcher-button text="List"></d2l-view-switcher-button>
      <d2l-view-switcher-button text="Grid"></d2l-view-switcher-button>
    </d2l-view-switcher>
  </div>
'

write_demo "loading-spinner.html" "Loading Spinner" '
  <div class="demo-note">Loading indicator.</div>
  <div class="demo-box">
    <d2l-loading-spinner size="40"></d2l-loading-spinner>
  </div>
'

write_demo "meter.html" "Meters" '
  <div class="demo-note">Linear/circle meters (depending on what your bundle exposes).</div>
  <div class="demo-box" style="display:grid; gap:12px;">
    <d2l-meter-linear value="60" max="100"></d2l-meter-linear>
    <d2l-meter-circle value="75" max="100"></d2l-meter-circle>
  </div>
'

# ✅ Minimal placeholder pages for the remaining folders
# (you can flesh these out gradually as needed)
for name in backdrop breadcrumbs calendar card collapsible-panel colors count-badge demo description-list dialog empty-state expand-collapse filter focus-trap form hierarchical-view html-block icons link menu object-property-list offscreen overflow-group paging popover scroll-wrapper selection skeleton sorting table tag-list typography validation ; do
  write_demo "${name}.html" "${name}" '
    <div class="demo-note">
      This page is a placeholder demo container for this component folder.
      If you want, I can expand this file with a proper interactive example next.
    </div>
    <div class="demo-box">
      <strong>Loaded core bundle ✅</strong><br />
      Add specific markup for this component here.
    </div>
  '
done

echo "✅ Generated demos in: ${OUT_DIR}/"
echo "Next step: upload that folder to Manage Files (or copy the HTML files one-by-one)."
