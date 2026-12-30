// Building blocks shared by the system definitions.
//
// A system definition is an object with:
//
//   id         Template name: templates/<id>.yaml.njk
//   label      Name shown in the System dropdown
//   os         Fixed operating system, passed to the template as `os`
//   toolchains Toolchains offered in the Toolchain dropdown
//   gpu        The system's one GPU type (offered next to "None")
//   options    Extra dropdowns this system needs (see below)
//   resolve    Turns the chosen option values into extra template variables
//
// Each entry of `options` is { key, label, choices }. `choices` is a list of
// strings or { value, label } objects, or a function that receives the values
// chosen so far (keyed by option `key`) and returns such a list. A function
// lets one dropdown depend on an earlier one. It also gets { toolchain, gpu }
// as a second argument.
//
// An option may also have `when({ toolchain, gpu })`, given the chosen
// toolchain and GPU values. The dropdown is shown only while it returns true
// (default: always shown). `resolve` only receives values of shown dropdowns.
//
// `resolve(values)` receives { [option key]: chosen value } and returns the
// variables the template needs beyond the common ones (system, os, toolchain,
// gpu), normally `versions` plus system-specific extras.

export const OS = {
  suse15: { label: "SLES 15", value: "suse15" }
};

const ALL_TOOLCHAINS = [
  { label: "GNU", value: "gnu" },
  { label: "AMD", value: "amd" },
];

// toolchains("gnu", "amd") -> the GNU and AMD entries, in that order.
export function toolchains(...values) {
  return values.map(value => ALL_TOOLCHAINS.find(t => t.value === value));
}

// The GPU dropdown always offers this alongside the system's GPU.
export const GPU_NONE = { label: "None", value: "none" };
